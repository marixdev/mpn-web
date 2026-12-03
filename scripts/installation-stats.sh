# Embedded verbatim in public/install.sh. No raw machine identifier is sent.
# Functions take a filesystem root so tests can use fixtures without touching /.
mpn_stats_identity() (
  set -eu
  umask 077
  stats_root=${1:-/}
  stats_dir="$stats_root/var/lib/mpn/install-statistics"
  mkdir -p "$stats_dir" || exit 1
  chmod 700 "$stats_dir" || exit 1
  # Reuse the original identity even if the best available source changes later.
  if [ -f "$stats_dir/identity" ]; then
    read -r stats_kind stats_id < "$stats_dir/identity" || exit 1
    case "$stats_kind" in hardware|machine|random) ;; *) exit 1 ;; esac
    case "$stats_id" in ''|*[!0-9a-f]*) exit 1 ;; esac
    [ "${#stats_id}" -eq 64 ] || exit 1
    printf '%s %s\n' "$stats_kind" "$stats_id"
    exit 0
  fi
  stats_kind=
  stats_source=
  for stats_path in sys/class/dmi/id/product_uuid sys/hypervisor/uuid; do
    [ -r "$stats_root/$stats_path" ] || continue
    stats_uuid=$(tr 'A-F' 'a-f' < "$stats_root/$stats_path" | tr -d '\r\n')
    # Require canonical UUID syntax, not arbitrary text with hyphens removed.
    printf '%s\n' "$stats_uuid" | LC_ALL=C grep -Eq '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' || continue
    stats_source=$(printf '%s' "$stats_uuid" | tr -d '-')
    case "$stats_source" in 00000000000000000000000000000000|ffffffffffffffffffffffffffffffff) stats_source=; continue ;; esac
    stats_kind=hardware
    break
  done
  if [ -z "$stats_kind" ] && [ -r "$stats_root/etc/machine-id" ]; then
    stats_source=$(tr 'A-F' 'a-f' < "$stats_root/etc/machine-id" | tr -d '\r\n')
    case "$stats_source" in ''|*[!0-9a-f]*|00000000000000000000000000000000) stats_source= ;; esac
    if [ "${#stats_source}" -eq 32 ]; then stats_kind=machine; fi
  fi
  if [ -z "$stats_kind" ]; then
    stats_kind=random
    stats_source=$(openssl rand -hex 32) || exit 1
  fi
  # Domain-separated SHA-256; feed the raw identifier on stdin, never argv.
  stats_id=$(printf 'mpanel.biz/install-statistics/v1/%s/%s' "$stats_kind" "$stats_source" | sha256sum | awk '{print $1}') || exit 1
  case "$stats_id" in ''|*[!0-9a-f]*) exit 1 ;; esac
  [ "${#stats_id}" -eq 64 ] || exit 1
  stats_tmp=$(mktemp "$stats_dir/identity.XXXXXX") || exit 1
  printf '%s %s\n' "$stats_kind" "$stats_id" > "$stats_tmp" || exit 1
  mv -f "$stats_tmp" "$stats_dir/identity" || exit 1
  printf '%s %s\n' "$stats_kind" "$stats_id"
)

# Read only bounded local hints. Never query metadata services, geolocate an IP,
# or send raw DMI/cloud-init data. Generic hypervisors are not VPS providers.
mpn_stats_provider() (
  set -eu
  stats_root=${1:-/}
  stats_cloud=
  if [ -r "$stats_root/run/cloud-init/cloud-id" ]; then
    stats_cloud=$(dd if="$stats_root/run/cloud-init/cloud-id" bs=256 count=1 2>/dev/null | LC_ALL=C tr '[:upper:]' '[:lower:]' | tr -d '\r\n')
  fi
  case "$stats_cloud" in
    aws|amazon) echo aws; exit 0 ;;
    azure) echo azure; exit 0 ;;
    gce|google|google-cloud) echo google-cloud; exit 0 ;;
    digitalocean) echo digitalocean; exit 0 ;;
    vultr|hetzner|scaleway|upcloud|exoscale|cloudsigma) echo "$stats_cloud"; exit 0 ;;
    linode|akamai) echo linode; exit 0 ;;
    oracle|oci) echo oracle-cloud; exit 0 ;;
    aliyun|alibaba) echo alibaba-cloud; exit 0 ;;
    tencent|tencentcloud) echo tencent-cloud; exit 0 ;;
    ibmcloud|ibm) echo ibm-cloud; exit 0 ;;
    ovh|ovhcloud) echo ovh; exit 0 ;;
  esac
  stats_vendor=
  for stats_path in sys/class/dmi/id/sys_vendor sys/class/dmi/id/product_name; do
    [ -r "$stats_root/$stats_path" ] || continue
    stats_hint=$(dd if="$stats_root/$stats_path" bs=256 count=1 2>/dev/null | LC_ALL=C tr '[:upper:]' '[:lower:]' | tr '\000\r\n' '   ')
    stats_vendor="$stats_vendor $stats_hint"
  done
  case "$stats_vendor" in
    *'amazon ec2'*) echo aws ;;
    *'google compute engine'*) echo google-cloud ;;
    *'microsoft azure'*) echo azure ;;
    *'digitalocean'*) echo digitalocean ;;
    *'vultr'*) echo vultr ;;
    *'hetzner'*) echo hetzner ;;
    *'linode'*) echo linode ;;
    *'ovh'*) echo ovh ;;
    *'scaleway'*) echo scaleway ;;
    *'upcloud'*) echo upcloud ;;
    *'oraclecloud'*|*'oracle cloud'*) echo oracle-cloud ;;
    *'alibaba cloud'*|*'alibaba ecs'*) echo alibaba-cloud ;;
    *'tencent cloud'*) echo tencent-cloud ;;
    *'exoscale'*) echo exoscale ;;
    *'contabo'*) echo contabo ;;
    *'netcup'*) echo netcup ;;
    *'hostinger'*) echo hostinger ;;
    *'ionos'*) echo ionos ;;
    *'leaseweb'*) echo leaseweb ;;
    *'kamatera'*) echo kamatera ;;
    *'racknerd'*) echo racknerd ;;
    *'buyvm'*) echo buyvm ;;
    *'datapacket'*) echo datapacket ;;
    *) echo unknown ;;
  esac
)

mpn_stats_report() (
  set -eu
  stats_root=${1:-/}
  stats_version=$2
  stats_existing=$3
  # No event on upgrades, reinstalls of an existing panel, or repeated reports.
  [ "$stats_existing" = 0 ] || exit 0
  stats_dir="$stats_root/var/lib/mpn/install-statistics"
  [ ! -e "$stats_dir/recorded" ] || exit 0
  case "$stats_version" in ''|*[!0-9A-Za-z.-]*) exit 1 ;; esac
  stats_identity=$(mpn_stats_identity "$stats_root") || exit 1
  stats_kind=${stats_identity%% *}
  stats_id=${stats_identity#* }
  stats_provider=$(mpn_stats_provider "$stats_root") || stats_provider=unknown
  # Each install makes at most one request; an outage never blocks setup.
  stats_code=$(curl -sS --proto '=https' --connect-timeout 1 --max-time 3 \
    -o /dev/null -w '%{http_code}' -H 'Content-Type: application/json' \
    --data "{\"installation_id\":\"$stats_id\",\"identity_kind\":\"$stats_kind\",\"version\":\"$stats_version\",\"provider\":\"$stats_provider\"}" \
    https://mpanel.biz/api/installations) || exit 1
  case "$stats_code" in 200|201) (umask 077; : > "$stats_dir/recorded") ;; *) exit 1 ;; esac
)
