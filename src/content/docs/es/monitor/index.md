---
title: Monitorización
description: Vigila la CPU, la memoria, el disco, la red y los servicios del servidor.
---

![La página de Monitorización](../../../../assets/screenshots/en/monitor.png)

La página **Monitorización** muestra el estado del procesador, la memoria, los discos y la red. Las métricas se muestrean cada 30 segundos. El panel conserva muestras detalladas de las últimas 24 horas y guarda hasta 30 días de historial. Un panel recién instalado necesita unos minutos para recoger dos muestras antes de que aparezcan los gráficos.

## Intervalo de tiempo

Elige **1 hora**, **6 horas**, **24 horas**, **7 días** o **30 días** para cambiar el intervalo de los gráficos. Cada gráfico también se puede ver como tabla.

Las últimas 24 horas conservan el detalle original de muestreo de 30 segundos. El historial más antiguo se compacta en promedios de 5 minutos para reducir el uso de almacenamiento. Por eso, es posible que los picos breves en los datos más antiguos se suavicen.

## Métricas

- **Procesador**: uso de CPU y número de núcleos.
- **Memoria**: memoria usada, sin incluir la caché del sistema recuperable, más el swap.
- **Carga media**: carga de 1 minuto comparada con el número de núcleos. Una carga igual al número de núcleos equivale a carga completa. Etiquetas: Normal, Bastante alta, Sobrecargado.
- **Tiempo de actividad**: desde el último arranque.
- **Disco**: uso por partición. Las etiquetas **Llenándose** y **Casi lleno** avisan con antelación.
- **Red**: velocidad de recepción y envío en las interfaces de red físicas.
- **Servicios**: En ejecución, Detenido o Con error. Gestiónalos en [Servicios](/es/services/).
