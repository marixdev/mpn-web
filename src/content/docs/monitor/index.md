---
title: Monitoring
description: Watch the server's CPU, memory, disk, network and services.
---

![The Monitoring page](../../../assets/screenshots/en/monitor.png)

The **Monitoring** page shows the state of the processor, memory, disks and network. Metrics are sampled every 30 seconds. The panel keeps detailed samples for the latest 24 hours and retains up to 30 days of history. A freshly installed panel needs a few minutes to collect two samples before charts appear.

## Time range

Choose **1 hour**, **6 hours**, **24 hours**, **7 days** or **30 days** to change the range of the charts. Each chart can also be viewed as a table.

The latest 24 hours retain the original 30-second sampling detail. Older history is compacted into 5-minute averages to reduce storage use. As a result, brief spikes in older data may be smoothed out.

## Metrics

- **Processor**: CPU usage and core count.
- **Memory**: used memory, excluding reclaimable system cache, plus swap.
- **Load average**: 1-minute load compared with the core count. A load equal to the core count is full. Labels: Normal, Fairly high, Overloaded.
- **Uptime**: since the last boot.
- **Disk**: usage per partition. The **Filling up** and **Almost full** labels warn early.
- **Network**: receive and send speed across physical network interfaces.
- **Services**: Running, Stopped or Failed. Manage them in [Services](/services/).
