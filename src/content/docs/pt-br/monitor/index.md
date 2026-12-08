---
title: Monitoramento
description: Acompanhe CPU, memória, disco, rede e serviços do servidor.
---

![A página de Monitoramento](../../../../assets/screenshots/en/monitor.png)

A página **Monitoramento** mostra o estado do processador, da memória, dos discos e da rede. As métricas são coletadas a cada 30 segundos. O painel mantém amostras detalhadas das últimas 24 horas e retém até 30 dias de histórico. Um painel recém-instalado precisa de alguns minutos para coletar duas amostras antes de os gráficos aparecerem.

## Intervalo de tempo

Escolha **1 hora**, **6 horas**, **24 horas**, **7 dias** ou **30 dias** para alterar o intervalo dos gráficos. Cada gráfico também pode ser exibido como tabela.

As últimas 24 horas mantêm o detalhe original de amostragem de 30 segundos. O histórico mais antigo é compactado em médias de 5 minutos para reduzir o uso de armazenamento. Por isso, picos breves em dados mais antigos podem ser suavizados.

## Métricas

- **Processador**: uso da CPU e quantidade de núcleos.
- **Memória**: memória usada, excluindo o cache do sistema recuperável, mais swap.
- **Carga média**: carga de 1 minuto comparada com a quantidade de núcleos. Uma carga igual à quantidade de núcleos é considerada plena. Rótulos: Normal, Relativamente alta, Sobrecarregado.
- **Tempo de atividade**: desde a última inicialização.
- **Disco**: uso por partição. Os rótulos **Enchendo** e **Quase cheio** dão um aviso antecipado.
- **Rede**: velocidade de recebimento e de envio nas interfaces de rede físicas.
- **Serviços**: Em execução, Parado ou Com falha. Gerencie-os em [Serviços](/pt-br/services/).
