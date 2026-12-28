# Performance e orçamentos

Data: 2026-12-28. Chromium sobre `vite preview` local. Perfil móvel: 390 px, CPU 4x, 1,6 Mb/s, 150 ms. Valores de laboratório, não de campo.

| Métrica | Celular | Desktop (1440) | Limite |
|---|---|---|---|
| LCP | 2,28 s | 0,12 s | 2,5 s |
| CLS | 0 | 0 | 0,1 |
| INP (3 interações) | 72 ms | 56 ms | 200 ms |
| Transferência inicial | 292 KB | 276 KB | 600 KB |
| Total após rolar tudo | 1410 KB | 1943 KB | 3 MB |
| JS inicial | 114 KB | 114 KB | 150 KB |
| JS com GSAP (carregado sob demanda) | 158 KB | 158 KB | ver nota |
| CSS / fontes | 5 / 88 KB | 5 / 88 KB | 30 / 120 KB |

Nota: o GSAP e o ScrollTrigger (~44 KB gzip) só são baixados quando a seção da lata se aproxima e nunca com movimento reduzido. Somados ao restante passam 8 KB do orçamento de 150 KB; o carregamento inicial fica dentro dele. A decisão é do responsável.

INP de laboratório não substitui medição de campo.
