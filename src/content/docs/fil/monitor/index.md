---
title: Pagmamanman (Monitoring)
description: Bantayan ang CPU, memorya, disk, network at mga serbisyo ng server.
---

![The Monitoring page](../../../../assets/screenshots/en/monitor.png)

Ipinapakita ng pahinang **Monitoring** ang kalagayan ng processor, memorya, mga disk at network. Kinukuha ang mga sukat tuwing 30 segundo. Iniingatan ng panel ang mga detalyadong sample para sa nakaraang 24 oras at nagtatago ng hanggang 30 araw na kasaysayan. Ang bagong install na panel ay nangangailangan ng ilang minuto para makakolekta ng dalawang sample bago lumitaw ang mga chart.

## Saklaw ng oras

Piliin ang **1 oras**, **6 na oras**, **24 oras**, **7 araw** o **30 araw** para baguhin ang saklaw ng mga chart. Maaari ring tingnan ang bawat chart bilang talahanayan.

Pinananatili ng nakaraang 24 oras ang orihinal na detalye ng 30-segundong pagkuha ng sample. Ang mas lumang kasaysayan ay pinagsasama-sama sa mga average na 5 minuto upang mabawasan ang paggamit ng storage. Dahil dito, maaaring numipis o mawala ang maiikling pagtaas sa mas lumang datos.

## Mga sukat

- **Processor**: paggamit ng CPU at bilang ng mga core.
- **Memorya**: nagamit na memorya, hindi kasama ang cache ng sistema na maaaring bawiin, kasama ang swap.
- **Load average**: 1-minutong load kumpara sa bilang ng mga core. Ang load na katumbas ng bilang ng mga core ay puno na. Mga label: Normal, Medyo mataas, Overloaded.
- **Uptime**: mula sa huling boot.
- **Disk**: paggamit bawat partition. Nagbibigay ng maagang babala ang mga label na **Napupuno na** at **Halos puno na**.
- **Network**: bilis ng pagtanggap at pagpapadala sa lahat ng pisikal na network interface.
- **Mga serbisyo**: Tumatakbo, Huminto o Nabigo. Pamahalaan ang mga ito sa [Services](/fil/services/).
