
(function(){'use strict';
var DE=document.getElementById('rex-data');if(!DE)return;
var DATA;try{DATA=JSON.parse(DE.textContent);}catch(e){return;}
var SZ=25,KEY='iq.rex.v1';
var TP={
  ant:{id:'ant',name:'Practice Antonym',prompt:'Choose the word opposite in meaning',list:(DATA.ant||[]).filter(function(q){return q&&q.r;}),off:212},
  syn:{id:'syn',name:'Practice Synonym',prompt:'Choose the word closest in meaning',list:(DATA.syn||[]).filter(function(q){return q&&q.r;}),off:140}};
var D2={};try{D2=JSON.parse(document.getElementById('rex-data2').textContent)||{};}catch(e){}
TP.uni={id:'uni',name:'Uni. Ad. Ques.',prompt:'Choose the best answer',list:(D2.uni||[]).filter(function(q){return q&&q.r;}),off:24};
TP.job={id:'job',name:'Other Job Ques.',prompt:'Choose the best answer',list:D2.job||[],off:96};
var D3={};try{D3=JSON.parse(document.getElementById('rex-data3').textContent)||{};}catch(e){}
TP.gan={id:'gan',name:'GRE Antonym',prompt:'Antonym',list:D3.gan||[],off:265};
TP.oth={id:'oth',name:'Other Exam Ques.',prompt:'Choose the best answer',list:D3.oth||[],off:330};
Object.keys(TP).forEach(function(k){var t=TP[k];t.sets=[];
  t.list.forEach(function(q){q.id=k+':'+q.n;q.tp=k;});
  for(var i=0;i<t.list.length;i+=SZ)t.sets.push(t.list.slice(i,i+SZ));
  t.sets.forEach(function(qs,si){qs.forEach(function(q,j){q.si=si;q.j=j;});});});
var NOTE_IMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAsLUlEQVR42u2dd5RlVZX/P/ucc++LFburc0MDkjEioDgKZgYUMRCUICgopkEZnUFHpDEOigEUFcGAKCqCOiiOjohhxBEEHQPBrISmU8VXL9xwzv79cd+rqm66m+6m2x+u8a71Vr1369y0zz47fve+8Pft79vft79v27Spquyoc8nmLrBy5Uq544475P8CQffbbz9duXKliohuJc0UMKq6tcds3XbeeeeZ/+PMbR6Eu8VYi6rG1trePvtQVoRsPLP1vj5uu/3Wpbf+9627lUq2FoIJ3vstXCAH3Jzvvc3hHNgckrzYX6vVSHxC8XPucVtzbja8Rg4494CxboO72Nzxs/skklCtV+997rOf+2djTEdVKRj7AZwtcamkZ5x48pm33nbrKQc88oCvXX7llZ8QkYke855//vlheydAypWKXnzR+5925Uc/cebo6jVPCCEs0NyXejcStLgfI8UhAQVVQBAB6a7M3jgUEGVwcJhWq0Wn3aKv3keSpuQ+n1nJgiC9c250DUXR7rnMRmMERcT0RGYxDkVEEKQ4Vpm5N+2eDy2uLCLds4sGwnh9cPB3Tzr88M9/+PLLrxCRxtxJ6BH3i9de+4R/e/kZN0xPjNWiUomlu+3206OPP/4Db1m58kvdsea8885jWyZCAFOpVMIrX/ays66/6qoL2uMTJY8SuryyMRtsfGbTHaNzvgMMRWVKlVJ3vDI6NTXDmTJHkOpG5+pdo/f/3tiwievJRtfVjR5MHmRsb18ZiBFCHPGYfzj0G1//7vdOFZFRVRVjjKqqUVVz2IGPu+b3P/v586wxWRaCjRBjqxV2P+CAr5z9tje/+9hjX3Jbu93uiaWwNfpBAC56//uPuPjt7/h6Z3LCZZCXyhW7Yu+9KMdlfJ4TpOCTHlcKgsE84KELrlP6+/qI4pixyUkG+/vxuSdNEzpJB/MAEsgmptdsQEA2RVxVVHSjCSym0KPI7DIEZIPJnTU2AirC6Jo13LvqvlAzFk+wT37msz5y9be+ddbKlSu544475JprrvErzz332E9dcOFVPm2bUrVmykOD3H3vvWEQDBhqCxdMPuEpT738o1d88sP1vr6/BO859thj7Ze//GX/YCaVO2jffa5bBjof8mc94Ql65513qqpqJ+no+MSETk03tLe1m02dHB/XxuSkqgZVVW02Gjo+OqrNOeMak5M6MTamzcaUqveqwRf7Rke11ZwuBoWgjckJnRgb06TdUlVV7zOdHB/XibFRTTptVVXNs1Qnx8d1cnxMk2TDfRNjo5rnmaqqZmmikxPjOjUxrr67L+10dHx0VKcmJmb2JZ22ToyNaWNyQjV4HR9dryv/9RwdBr9CrN+jf2D6qiuueOwcxTzvkH32/eVyEe0Df84/naX3r16tbzzrLF1ULusA5Ls4p4/fZRc9aJ+9/nT2a858jaqOdEWrbNG4ufobXz1wz6Hh0UUi4RHz5oU//uEPBVGbTW1OT2uj0dCpqSltNaa1o6otVZ1W1aaqdlQ16X6f7v4vVdV299Pq/k26Y3vj2nOObXf3deZ8NjWu2f3MPd/0nHFz980d15ozrtO9v9ac8/X2qaq+9JSX6BDil1qnr3zVqy6M+/sQEU47+aXnLI9LuljE77t8md577z2aZcVk3vrTW/RFR/2j1iEsAn/Irsv0UUsW6SH77vfjD33oQ0f29fdv0cJyd9911yPJsuGWKocfcgi77b4769evn7Fa6pUK3nsawdP+nx8Tr74f5yLU57SThBCgVi7hrKWjgU6nQwhKrVrGGiHzgU4nQYBqtYYF2nlGO0nBQKVSwSK0s5QkyXDOUiuVUWNoZSlpkhA5RzmOMcbQTBKyPMcYQ7VcxgCTnQ659zjnqJTLCMpUq40PgThylEtlgiqNTocQAnEUUY4iclXa7Q6Zz5nX388zFyzhPwRpe6999937muTmW7M/7bbrT47YZZfX2TTVcVTe/bZzWbp0Ga1Wi/GxMfY/4JF8+Rvf5Lrrvi7vfutb5a5f/TYMVSxjq1Y/8eJz3/a1Jz7qgGvOecc7LzryqKNu7q4IM1cSujzXGU1RrpRRVayxXYtBCd7jUZpveQvNiy8ipPkDZPPURgpYgMZGvwEmN5LrvX0b28PjGynhsIkxCkxsYkWPzzmOTegPs4l9obu/KRCLk5RAet3Xy8mtt5zzocXLR8fWrZtngEMPOojjTjqRPM+x1uKiiOnpaUA5+ujn8sz5l/Cxz/zaXHJ1iel2OfQ1p6M7b/rxi888/oQjX/Cc53zs81dffZG1dnUIs5rIWWvoGZFZnuE1UKlViZyj02ox5ZX29V9l+sL3Y6qCLTtMUJg/jKlUsCYmTxOydeuweQpSWKdGZkmmqrOEl0IhquqM+Tmj3LuU6402hdWIk57hCajSO6ynaqVrXs5SvTega4fOIXnXcp4xm3uHGgOSWbQTUKASW71jdJRrV62ZVzORTmkub3j7SqrlGmNjY0RRTH9/P6inlTo6d3yYwXXf5uyTS7zo6Y4LvxCZL16P5iELum7twPev/co5B+6+5wv//V1vf/ebzvm3zwIqImoiZu8xdNnCGoO1tuC+yJL+5H9ADEQOTXPsyHzEGvzd99O5bxW2HFNevpxgLOoDhID6gHqPel/8DsV+5u7rflfvwRdj1Bdjer/nnouZ4+aO88XvOftnzrvBNcLMvTHnGoQ5+3qzo0okRj4usUwZp4Yg8/r7+cg7382nLr+cqBRTrRWiztgITdZSuft9BCOkYzm7DExz8Rua/McHnTzl8bElLqsT8vv+9Ps9v3D5ZW8B6iKiqirG+zBjFFpjMGLodDq0Wi1EhIoIsXWFyZZ7pL8fqfaR/mUNvlwm5Dnp6jW4cgk3MIj6zUWY/ja2gFIHvqfCt33GsKqMB0+9VuG3v/4V/3TGGbzs2OP50Q9+iLGOgOD+cAGucw8Yh7OKz4R0IueJe7f52oWWR+4bScdjHISovsudQPvHV7+hAhgTQm9dgrEGI0KSJLRaLTQoFcA4M7OkXbVO8B6xQmXpIlylhARDpgEXxfztBpMKfyEAEcIf0hw8NDTw4uOO54mHH87o5BS7Dg3w51/+nOc9/en8y2tfx5/vuo1q+A4C+DwHMYVEMUpAuPEWy//elVMyIpV6ZD5+/p79wD+tOOIDR91/f2N4A3rNeLRiMMaAdBVgTzYJ4D2mUsYsHMHnGbgSbuEIEpQQwszQv/WtjJAaWIZy3hHP4kNXXcWFF1/M8C6PoNGy7LJwIT/8+rWcfuxpXPj1Q2nOP4ZooIamOSEUrmquZd79acUnnqmAnPy8Oo8duuLw5ncOfk91zedfW6n45caUohklHLKc3OfU6jWGhoZQDUwFJc8KZ07EkE1PYhXK8+eDGuzIMJRjRME3Gti/2SVQsJ90lTIG2sbycqA2NYZR4bTXvY5rP/0MTn1+wsDACDYaoTMxytvfeRlPO/M+vnT7ydilh+MiJarmfP5bJX56Z4tYMnZbXOa1L0oJ0xoq7Z9Gld//66EV/fPiDcg1EwwzZsZC8ToTEkONQKdDZ81qlIBEFjEgeU62ej00O3hjUJ1dTX/tz0OMRhdGCDCtcEhkORqYMAYnkGXKAPdyzhkRn1hpOHDfFr+/f4IallW3/5QzX/sZnv+2Oj9Pz2B9vi/v+1yTfqNMaaxvOskxPJSS5wYsgcUv+n5p6DG/dAQ/E3U0zuKMZbrZIE1TRAx1I2SR3UBU+olxOu0mrlon9zna7kCaI1YoAapmJv7IDiHM1knwvPvZnkVoFIyxqPEQimjpa10xGVGAFoqfXk08/ivy6Wn2HWly8etznnGI472fi/nVbzoM0eFH3/4Gx9y8mD12W8LkqCcLlic/ysuxz0w1nQJLjpl/kEl2f9vtMUy4kM06BT3OT9IUgGqpREk2DGsVNrMQkpS8PTbDOMYKTg33i+CxoEVMVR7gjm2tONi2YwIwz1jqeDoats0QEyFVw7eCYlHGUF5g4UA848CI8aQI7k8fxU38EolL5M0ERDj6UMczHuf45LfKXPI5ZWxcqU6s5vaf308lcmRxNbzpdY9LIvuDSuID4iKZHjjh+ul4+LJw9/XOzWWXXijf9RIdqmzKqtSeM+Rm6WVVeUcQvp1D1QpBHVmeYTFYBGTnrYMgBecviBwXOmFFSEl69y1blk8e6BfDf4WIG3NPfxQzb948zvQJ7emJ4nhbxaWrKd/3YUxkUYpQCEDW8JRszutelPOCf6jy/i8KX7i+TV0JrSwx+++7/BuHnX7jDY3fXHl2OT1/cdq3j7H7nH3FEpE7VFWciaIiKQKEPCf3nkqlQhzHdJrTTKsSsJtlVAWswpTAdwK0g5D5FBtFhCjC5x78XEdVtlKgbNuERSi35Rm32oi9xdLs3pcAJlLU6iyHzQ2GCXTU8ok8YIOnNH8Bx4uyYrifUU2xzSlyW6N0z3sJnUlMNaJwdrpOqwXF0B5Tli7u8MLD6nz2OuiEhKGFS3jXZ75yK/DRib1P/s/B/v2XSLLWjMMvi4TPRvk66YYE5iphRQoveAukCgKDwFnGcJ2BoAa8Jy5HqI/wAxnxiIBXkLBTNEAG/KNxHOkCGRHV7pSLgWSVQitDIt1gXr0IwyJcmiq/wVGzyopYeL6B6VYH5y06X6jv9i3s776NlswGxJ+9uhJHgeZkzBsvzqhay6SP5Z+PUQ6tnvu89fe84VfLlx/yTVly4O8fwAAh871kHcYYnLU0202SJMEq1AQ6IXtQvk2BE0zCC2MhR4sUYu6xyyosWFmmuqCF5rqluXwoOJGC3JKCCr67olFFI6F5Z5k15+doOhs1VKCE8Ofc8QVr2XVggLQUcUrIqWpGSyEfbTJ8VoVa/BV0sjAyNikCveAGlU9fbbj9jx0GnbDviqqccdQk/P5LB9ajm67pTJx8TUP1nXVW3gErESk40fmQzYgFYy2CkHaVcCWOiWbypw++Tfdytd1VobkigznRPkCrYP5eRFw2EZXcbv6XrgjtihwrYebEaqF8gMf0Q74aJJ5V2nWEd+VCp6+KWuGJScpTK0pjzTja9sT7lhk6whMaAXFmkyJMFUxJWbWmxiVfDAyawFRu+dApnr4+JWmU83K413U6U/s4mIbzFVbOiYZGEVnIqQG1vjqqinOuEEGqZN3U3dZI7rnMrUGhDOldypoLoe8xDkkFLdL5M4lHkR0piB6oo/IoYvpHgXx1KIivEESoqnKzd/xo3iC22aQvHuQkbROyNoEANmLeqQYXJWiqm+UUDYqtlHj/JcKasTYGw2EHxRzzlJR8UtWY1HbKB7VbB3zkPcNwdxEEnZXDzhhLX18fk50EgpKmKdVKBRdFtKamaAQl97odarE4QEzO9LVK8xpFIgMqhDzfQH7uXN/WYyQglV7I2hB8wJWqfJKY2EWszXP+cfUa9u+DsXYb07LUnmqoH5QTGpsXmz4IUdVw2+0xn/t2Rr8xdKzl3FMNxoMXH6JK3YYVr75puMI3RCRsnBVzNRsx0N/PvWvWkHY62Mihud/A3OzBOmS7uFKRWj5j9NlSCeMNIct3etS0CK/lxRSHHtGUwSjmu4sWcdvqUezatey9eDGnja2hOdXBCtBXYt5JBpumBNky6wUT8Y4rIGSBCQynPTfi8ft1SKZUS+pNNvDsabfi1G+KSHNTeCM31mrQaDYZqVTpZBnOWCZbDUySYI2hLkLiZKuNQ92cl9SDRbVTTOzAuCKWvwNXgDzI/WiAKI7pLFzIh+9bx/z+PtagHD22juV41keCNITBEyPKe6SECWVzFrj3EA3AV75n+d4tCYMmp9Rf5Y0vVkLHIyh5NKjZwuPfWIVP69XHWhF5gAnlhktV8iSlkWeUK+WCSN6jeU6tVCLqer5b641GWyEYNM2wcVyEQHK/w/RA/iD+c4gc80fmcclkm7Fqlfb4KI/tG+Z5jfVMmhybgV1mGXyhoi2/WdGjCsYpk9NlLvg01EkZD4b3vMSydFGbdCKEOArSWfDcn1d3OfZLIpIWoueBd+Y6WcbQyDzuG11Pu9kqUoAumiF6Cvhct4r7asaw3tut83oTRUoxiKJ5Xlhaqg9B3guDoogGUmaNBhFBg+JzqJZj/pApl65dx7yFI0h9iBPG11GPAxOiaGKZf4KjNNTCT8kWZX88EHHZZw133JMyQMSjHxHzsqMTfCNgCFDdU8I+F+zTgr1U9aebEyAOCz4Uvq73Hh9yKpUycRzTajSYDooPWw6qKeAQPpg7vplZnIYNx26GJSX1uDhG1ZJn+UMOxC2P4O1OWKhKRqG/NICJIsyCIcoifDZE1BYtwceWpyUpT42USaNIE8qPc/Q/y6ONIke8yVWkEJWFP98dccmXPPMMNNRwzssClSglTa1GGDM9csZfEhb/3K6+a21t8b66OeZyHhhfs65ABvRCyQVA9QG4tc0RPxLDZIAvZkI7dIj1gYi5zZ6pnWLpiiO2XydY4Dc+4sjYcAJKB8GqQq7IinmUGw1+7C03VBz55DjtFE4o5wQJiApqY+adHCGmVTgrm5VjipQMF3xOmJzOsASecWiFIw/JyabR2KbSqR885vd+0ysb9/75BytWNH13JW7ywVzmA977IqZjLZF1TDSm6XQ6RMbQb4TEbl4JC5BqYJ44TomVb2aOsnaNy64zppHBDAdkU45MAeklimNCLkUifjtWQAY8wcBTYyHVMiX1iIlQE6FeSYLwkYk2zXZGM885NTIcgGfUAA2hdkRE7dEpNCwYvxnRA1Hd8OOfO66+IaPPKRpFnHcKkAcEIfc2T1a8/vsVx/2Du+3WebB7dzBrZtIltPceVSUulbCwWRd8rgOWkPNqYzkltl2UMmguyFDEyLmO8m5pV0vOzS0E6IasVVMg7uqPLlJHtzJuIcXKqYWAEvAqiIkwbgFpKcX+IubKj8f8qjWKTVoscyVONcIUimSKDAnzXxIwaTYDddncc+Ya8Y5PBZzvMIbjn14Qs98+bZIJ1ZLz0hk4Zq1f/OJvhcm7p3s2/5ZAugUuqLvi1AeCKlEUYY1BQyAB1D94YkWBNoojLRwwEUIK8Qph+GBFpjO6CO4HiSh1cTIhZwYoxNZaYQYhEBkQO0SejhMxSfMxy/h4Y4pSmjJlI86IhAWkjFtBmoaBE2NKKzw6Jps1O/NgiOvK579T4qZfJwyKZf58x+uPywmtIvzh7QLN9zjnGwb+EDI6PejJg66AmQfIPV495UqFOIpoTk7S0q2zgmAWQV1AaxSpQHp7YO0nI/r2d2gWtkzLLqhLjcGKKXA82+CCC4qKFBNoWmSlPvqiiA9c7/nt2gYVIxxsIp5DYFIC0hHcHmWGjw7oVACz6dsLgHPKeKPC+67I6DOe8WB5x8mWkZGcdAyNY5X2giP/q774kHeJyN1z4lRbvHsXYQndaGKgYLoQQkFA0xVOErbbaTWaM3GZZ9JJF/SxNeEDMHGEBoEs2yY/oad7vE+p1gJ3DM/nU3+5nwEjdMRyphUichIBTR1DJwpxX4bfQshBvWL6Iz58qeWP97epi3DIvmVOeGZGNunVRYGOXXS33+vTZ6+FMVU1PeTbg+oA77Ne8BYXOZx1NKYatNttStbSJ0LH2oILtiMepKLYuqK69Qq1YPoUqcbgDWR+q8MWvWFGhFJo8ZH1q0gjTwjCUVZ4os2ZpDA7awc7Bp7s8Y2AbMbZDCq4inLXnyI+8dUO8yQwRcS5L7OUohZpomqq1uiCk7/e11e6fUaMbi2DZvgZsvYmwntPnhcxFNt1Zh5SUCxsO7xBFOikCAZx0TYd6xX6gnIjETe0POUsUDeW0yNDGnyRKYtKzDvZ4zSdee7N2f3iKvz7ZwxJO2dKDcc8rcZhB6Yk06KxDZK5x682j3zvfympdLl/6ycgshFzQbSqSqlUolqtoqq0tQBcbVc0dEdENHtBO2u3WgQ5hDYRH02LVdsQ4SQr7C2ellNCE/qOdFQeGQgt3axd4APENbjhpyWu+0FG1Sj1Wom3nJqhWYJIQF1NsuWv/lwGPymAw9uW8nMYO5ta9B6vgXK5TBRFtBoNWkDI/3/C3RTNMiSKC24MW6748cCAMVyZG+7MAlUj7O4iThBlnJwosZiREsMvFmjRg3FvciKNKJ085p1XpJS1zYTG/OsLYvbYtUM6piGOg2kPPOt3svtJF//nl48bPfb2/baZT93G8AzpBuN6dbCO7QTa7PCVkG4+PjCHaGXgfnVcnuZUCbQQXmFh2GSMC9jE0HecEi3soBMB2UK0Mx40fOprET+/M6FPDHsuNLz6hSlZw6uzmEzmd9w+b74oNtE96PaFUkxIsllglrVYY2m320xMTADQJ4JzdpuRPTslvh9CkX7cjE7yQFWEy3PL2p53HFmebXKmCNg2uD0t8470mIbfLPFVwcbKmnV1PnSlMCCBaS1x9qmWwYGU3IPPgibLzrbT9YOG9I//Vu6K8G0mkZnL3b3n8t7jvd8gzfhwwdz29NSmbPW6MfwixHw1zxjEYIzj1VaLek4Rgo8ZPkUwZY9uofY8BLB1ywe/CKtG2yQKhz7GcPxThbyhRGTia/t6v/zMD0gy8SNWnKhbY/NvUgQZazawfoKGom7LWkKWFkpY//8p4W1xAEwwfMxD7nMSYzguini8pEwaxTcNtX+IqR+aQnMLiZYAUUX55R0lPnN9xoDJ6ZgSb32pwZo2mRIiKybb/Q0/Kw0MXVoR+dNDaVVg5iphzQM+eOI4plwu6sVaQfF5eFjSXMQgYvEIAwI3hIgf+kDZGoat4+WuwHRKrriyY+ikgPPZVoR3q1zwKcV32kwGx/Of6Tj0sW3Spqiol3TouSSLzvh2me/fs61m55aADAUgC8HnsyIoEsGIeTgzPg6YxHCJ91RUaSCc4oSl5KQGfFvoe66hvHdCaLFZzzr3EPUbvnFTxPW3BGoCw/2Wfz1J0VbAGI9x9dBe+trvaZ0b4HAvyEPqmGJC0plVwpHFWUez2WRiYgKRIhztIvOwUMIP1AcBr57+yHGNlvh9lmNU2c86jjc50+RIIrjFJQaPU1xrC+EGCoBxsx3zzk9mVEzKmJZ47XERK5bkZKkE54KkC59/58Cuz/yXIb78k7mB5B2yAjZWdjzMq11UoIThj5lwJcKgE5rAmRb6JJCLoKkweJxSGs6KKIFs3ux0dccnryvx6z+nOAz7rihx+jGBdBp1LkjOvHHd4y3vAe4UOS7dVqdrkxNgTDRbjJF7QgiUK2Xq9TpihKZCloeHlSU011ysGuFyb1mfdkiiiMNLEU+xORMopi2UH+kYOCJCG1qgdTcTbnAluO9+x8VXt5knOdPB8paXCn2VDoRMjRXxC158XXX+wVf1ICY74hlMz+GSLtcHVaI4mlHCCVqg3B5mmwf6EX4aLNdnOfUAJvO8qWyJLYQgBBzDJxboti1J6aBgyo4LrrKMjue0FZ7+eMfznpySNtDYBJPG+6+1B374y+qnZDP9hLZvArIedhywUkAFgw9kWVZURapuNSzlIVs13Zi4hq2TnR0xfCSHPHgc4FA+3sn5gy0xL43oP0yoPi6BZth8vEchrhhu/lWNL37LMxR7WgiP2cOD9XgJeOM07PKGH+bwmx3aogww3s/a+OIc1lharRZTU1MgQr8xWLeTlXC3fkPjGLdgEXb+0BavFroe+s1BuCWHPmuZFshz5ZtpzksbGZeUy1ROXIqrD3ZFK5s0f0SVII53XeHxeRujRSV/mitYQsmoZP1PvLO962kfHr3v98mO5P4tKuEe4ninc31XuQQFNzQEIWD6B6FeZXP5m16Y/G6FQCAjsJeNqEgBPQwolyQt/vH9MVf/7HiiZU/DlcEnvqhd6D5Z7gXXZ/jKD4Qbb+swYIQQelB3wOeSykAWHvGOb05G3LJs2Z737OjnN9aaGdCIz/MiGlqpUK8XSOnpoORZ2EnElyLxbmJMXCn2lCyh2QLTzQFs0mgXPDCqYDXQDIaTIuVLFcvh5TKTWUY5y7j3jrt41VlX8oLzSvx47HSiZfvjJCfPPYrBRMJUo8x7PwN94mfbrRUKPhAFSYdf9Iew6LCfrfjjDaUd2a5y1grCzultoYTgiaOIOI5BhHYvPbmjrSApUn0hjnDzh3ALR1CBPEnRLEWnJgs231QqTRTBsL5wg4hQ6kHZxQUu8hmXHn88+xx2GNNALbT4ybf/k+ef/jVed9n+/KV8CvH8JfhOjqsJH/2acOe9OWUHXixiDArqJBPsLs3mLud8rjPZ+h2779oREd3hOsDiZ5reiRGccSRJ0i1TFSrWIEZ2OPEFAWNxtTpqHXmzWayGsTF0dHyL/o3BkGFZpx4hEIswzzimVZnMMo469kVcf+ONvOf97yVaMEhTa/TnE1x1+dU847Sf8IEbj4LdjuYv9/fzsS9nDBrwLuI5R9Xw6roYKRWWv/LHZy19xAdGBmu3wp7ZzpACpuOzboc2cLYozOh0OjQaDTQE6iK4OWJqBwRwEF+stmjRCDrdwTpDVHHgk24KUB5k/pQWgfXdXnA1A8N40IAV6IzMI1fhla99FT+8bCmveJ6nqY6y7SNf8zveet5lPO+sCV7/0UW0pzOmQuA5T4l4wVOEqTxoiSDT8RM6LH3zx9/1u9a8tuqKTWH7d6AS1q49rDMK+IH24Q64mBT1pFqrYMr1ogNLDMk99+HHJvHrRrsgLd1i7McCTVWmuvSoqVC3SuYV01eismQJGgKj6+5haXkV73s9fP1Djicc5Gn4PoYocdtNP+Sm/76dmoFKqcabzxiG1jgB0TJw7/TynwLfGhkJe+Vr1hyjqnZHix+K8E+Z0LV41BfR0HKlwsDAAIgwrYrPHqIOmKlMAXURbmQhUi6TrxklHhwEa/HtToHM2woeswoNsbSkALoMo1Qpzm/6+kjiMpERBioJaWeSbCLjwEe0uPbtOZ9aCfsd0Ec5KjFULrEuBE5/zStYfsxNrK+9AKHoCJYkjQaw/8R/XH3E1FVXvhiobG/S5UF0ADNtZjQUOWHn3EyxdkKBE3rIMt8HQrmEW7YAv2Yd6gQ7OEC2ak0B5zabUbibWgEC497Q7nps84wUdQk5mHnzCJUqkTU4P4nzOTaCTsODyXj6gTDYnxHEkmQJu+y6J68/952oXQoLj6fwn4XJtetWASvyL1z56vDrOzNgp5iCxuPRUMy6jRxGDFmakiQJ0O0XZOUh6wCJS0RDg4TRSdxgP36igdcMj0e838bws7KegNeiLmBEtIDXB5D5C4kH+kkzyKbuRgOEYCjPL/Hfv6pz8Ms93/1xC+dT1voybz2tzvz0P4s0QNkASBvlEU/8hyeHm3/4stKNP6hJSO6SWq11HpgdbgX10NE5ELkIZyyddqfwhBGqIlhrtpv4qkXgxpuigNVPNsjyjGjeAIw2MCLbzFqisA5TlMJ2V4B0YYXlZcupxyXStpJM/RkbgasZPvKliGP+xTO1pkMJpeMiPvrPZV7ypNtp//fzMb8+FtP+ExYrGTBULe898e4Lnp1nqtZKht85vpCzwc+0Ksi71YvGmhnLaFOda7faxQ1g4hJ2ZD7kBYLZLFuCMwZtN1G7dXDFB4ahDetnAkbKwm6fagXMsiUokOee+dE9jCbCWReV+dp3Gyy0yqjG7Lt7lYveGDh4/w5+smgOiO/QA4mIMTSvulLz8bXeRLiQZzstKGBMFM3Qy3tPHjzlcpn+/gEAplTJc79NSlgQJAiaQzw0QD4+Tj42jojFjI6RrVpFOjGBMVsPWdwgFiSwBkFUicWw0Abybm12WLSIqdwzf9hx811THHG2cv13E0YiYb13vOiZFb75gZyD981IxzoEn6F7vxl99NfJ3VIUD8Yiq+4TTxAsZA8GKn4oKwBjZ0r3CYGgARtFM7igvPfE25gp0SjCVmNyDKZUJp8aw69dC3hEipKo7RGmBshUWBuKnkSxsQwBOYUesSOL6HOWj190Eee/5QZMK6JKh7ZUefdrY17zopTQUrLxNpQW4R/9ceKlzyuKR+JuV9UQoFvnUNBl56VkXQjZzIWk27Cp3WoT8hxVpSpC5sw2yWdcCTu/H9KsMD/LFVxfBd9uF3XHD6EgzwBJgEbXLKhT4HZSH6iWLWHeEGee+UquuvQTLIhixnHsvjzmY2+Egx/TIZlUJE1gweFkB1wKlb1op20qcYX05ltwCCFy+FCAlkWLitqdNgHe+1lEsbEzbStVlWqpRAWYMrJBw6YtyweQ+YOEZoewdhy7yyLM5BSadWYbrm4n8XtO2KQoDe9BhLooFTz9QfnfSp3zXvka7vrTn1gUl1iXKkc/pcwHXu8ZGUxIxlOioHQe8QaiR/07Je9ohTaddeO0zz6JztVfIXdF+x5rHKoFbXZmOsTZAv/c9YRD12M1RbHC7EsO5rz04EGIZIH1Y5iF8zFli2qOpp0dcrNFQSA0vGMaxRthvhgWSczngvC+8Sb5+BR1YDLLOO+Vw5x93BSkSjKWIdURWo/4IGHXE4myDsSG9KafMfHyl9P3m99AtYS2i8aFUonACiHfLIRoxynhXmViUabqqVYr9Pf3o0GZCgHvQ7fLi24ytvOAKGeWoGvWo6UKYf34Q6r/3dQKWE+go2CC0ifCuzLDW/OAs5Ci9O+2H1/64ps5+8VNspbgWxlm3qHwpB9S3uNErG/QsJZ1l1zM2LOfRf7738CAQ4Pv1ifIDDzfGMj8zsNFzRTpSVd+ew0FRtRaggaCSIGYo2hsN9fE1FAgiHVuGVeXSiFPkHvv6yqFHdeQwCCsQ0k0MCTC/+Q5SQjMN8Jo8DztiGfwgcs+z26lG0m/38ZE0F72CtK9LqC/MoAYCB3P1Jmnk3z2s0gFTNUUMPg5WGULRS9UBTF2Zyrh2eoTYwzOWJqtJlmWISKUEZI5XRNFis5X6gy2v1YU47UTQpIUBtXc95kQdmgSoRCGhvXqCBTNmRyKt5aGz3nDc57DW756DZgSjV/eQjWKSR95GexyCqV2gzwSkp/dxvqXv4z8f3+J6Y9Rn83Wom1r2nCHrACfzeQDjCuUcJqmqCq1UomKCI1eKEKkqPvtqxPPnw/tBC1b4sV1snXr0bH1G1BrR4cOCzEorAqeCIiBMZThKOLffMZxBx9C7EpkeY4tLabxqK/ilh5JPVKyqI+1l13G1Jv+GTvZQPodmqcPlizFSLd6V3eiCJpp5h7CTM+4nrXiVQm9YsUQkDgmHhkhW72G0O4QNBAvHKG0eDFpJ8E3Gxu+TIAduwJQJZWIKVP4KE8wEe8swZIOjA0PsFAVyVPyZa8qKl1tRtpMWfOmf6b1sUsxFYE+B/nW4fkLfNpO9AOMLc+svuADPgRqtRrOOTrT00ypFp0PKaJddngADYo2WrjdFhHGpwmNJiwImL4+/HQDdhKWWiiU7MmR0raO3VBeLh4bUiaAhcuW0ggBnW5Sq9VxfRUav/4197/8NMItt2L7HCF48NtWTJFvQ7BwO8xQP9PHbSYpLTLbOVEMG4TAncVUYqRewVTr+NEmZqC/4BQrzLz4a2eYbECCsosmfFAMitIU6HglqhrM0iXkzWaBY6pUGP/CF1j/utego+PYgYiQZ9t+a9Jtn7CzQhF+jolluwXSzXaTNEmwQFWg0+sVYQyhkxY9JZYsRpMcOzyIrVWLTFYr+SsgeJUcGO8G8QyCFcH7Im4y0N9P2phm3RvOYupDF2NLYPosmm1fSldVsS7aeSug9/6AXomSiJClKakqtXKZEmBd1wEzgm9ME7XaSK2GdhJcOUKsJbSa+Klx/hqVHMIc50gVNQbJA+OvOZNw8klM/sfXSL9/E7bPQNDi7RsP4VqGnSiC5uqX0C3/sd2JKIJxSgjdlKSAqCe5ZxVuwQimEuPbOSRT+PWjBcTY8NdH8YaAlMD/4hes+9kvEAO2P4J8xwAZdmZ5iivC0V0rKMvIg6dWqxHHMc3JKRoa8D1gVo+wPiVbdV+3v5ApMmpdwJkRM1vH9dcsKFCgYrDGFEVe20F8nSN2ej0PlG3W2dsYijAy2xfQFp5UD5QoIptOxgiI7caOxBcwkrkvLnK2MKCVHdoXdGtWAnle/N1GMVM48EV6qFQqgTVFYHGDF2ntDCWcpklQDQImabaIXMT42DjWWSJj6MOQWPfASegSd+b1UzM0CCAGE0WELJtB1T2cN9+1sDoI1aEBqrUqQzFF/sL7nfpWELPHAY/+JZEbrYvorT+5WX/7298yMDxEmmVYY3AixJVCVWzqYzf+LYIJHvIcG8cgRft60wVRPaw+WnB4RSzqLd/Ji1YEaSthsYeov4r6onRrp3nCxxx55F0f3GPFLX+87edHTTWm/CtOeLF9/0c/zK577UmSpmipRCvpkAPB2K2QKd1OG1q0pHSlmDTNZ1/cpg+f9aCm8HEn1fCF+gC/RqjlymC9wmPF02qlOCOEkIWdNgEikn3hyk9dcO5Zb3xKPjbWt/aev+QnPee5Zve99pKJySmyLMOPrkWsLQodNr6TTeFVupWbIQSMDVgXkeWFOLKypeM2CMNsKSK34XfdSJhvbApv6r2GIgTpNqnqq9IpOUas494054TJBkvoMJl2lKDBLVhaE2dZmaLn7wSTWqIo1vPffM5pV37i0gvLzg1naYrPc9rTTabSlDl20ibotuHT9tI3Ouf9MSKCiyLSLMOosuUWgLpJum5uzuaO6L3rWNENXhah6Jy5mT2zB0qVCqVSiXp/H5ONNqdWLaevX0dDAzaFyv57Ur7muvPn77PP+V1M0A71dGaykS6KwpevvvrQqy69/PSJdfc/aXJyqm/t2rXak5WEoph1bj535mFktt1N4a/JzFuxeyvBWkcURaRp0lXMs8TZPJPKBufcwEzs5TGkB6jTDSZfRAhoAa/Rja/TtW2ssHDeiCSN6fIBg3V/dKXkDm1Mhql2YqUUx2bZ8smBlSv/p/LMI95eu+222znwwHxHA7Nko1BLKJXLdNrtkWuvvbYa4qDlSplOG6BIK5Yps2GCsUOZ8pxfm9nX6VAulzcYw5wxc49+4Pm6IytAe6MjK9BpbzCK8kbXKM85z6au8ci+oSUrxCfEproqxCYaqA2QZb722MeOV+G362+6KeNJT2JEZOdFGqF4eT1/02+C3Cn+3U6lh2wmACUrV678PzURK+d8Zneu1J0BSf/79vft79vft4fJ9v8Anpngo9wf3b4AAAAASUVORK5CYII=';
var VCICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-4.6-4.6a1.5 1.5 0 0 0-2.1 0L6 19.5"/></svg>';
var RIB_PAL=['#8b1e3f','#1e3a8a','#0b5d4b','#5b21b6','#9a3412','#155e75','#86198f','#3730a3','#166534','#7c2d12','#9f1239','#0f4c81','#b45309','#4d2a7a'];
var LET='abcde';
/* ---------- helpers ---------- */
function h(tag,props){
  var el=document.createElement(tag);
  if(props)for(var k in props){var v=props[k];if(v==null||v===false)continue;
    if(k==='class')el.className=v;else if(k==='html')el.innerHTML=v;
    else if(k.slice(0,2)==='on')el.addEventListener(k.slice(2),v);
    else el.setAttribute(k,v===true?'':v);}
  for(var i=2;i<arguments.length;i++){(function add(x){if(x==null||x===false)return;if(Array.isArray(x)){x.forEach(add);return;}el.append(x.nodeType?x:document.createTextNode(x));})(arguments[i]);}
  return el;}
var IC={
  left:'<path d="M19 12H5M12 19l-7-7 7-7"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  right:'<path d="M5 12h14M12 5l7 7-7 7"/>',redo:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'};
function icon(n){return h('span',{html:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>',style:'display:inline-flex'});}
function svgI(n,w){return '<svg viewBox="0 0 24 24" width="'+(w||16)+'" height="'+(w||16)+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';}
function toast(m){var t=h('div',{class:'toast',role:'status',style:'z-index:400'},m);document.body.append(t);setTimeout(function(){t.remove();},2600);}
function lc(s){return String(s||'').toLowerCase();}
/* ---------- saved answers (this device) ---------- */
var ST=(function(){var r=null;try{r=JSON.parse(localStorage.getItem(KEY));}catch(e){}r=r&&r.a?r:{a:{}};r.bm=r.bm||{};r.notes=r.notes||{};return r;})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST));}catch(e){}}
function setStat(T,si){var a=0,ok=0;T.sets[si].forEach(function(q){var v=ST.a[q.id];if(v!=null){a++;if(v===q.k)ok++;}});return{a:a,ok:ok,n:T.sets[si].length};}
function typeStat(T){var a=0,ok=0;T.list.forEach(function(q){var v=ST.a[q.id];if(v!=null){a++;if(v===q.k)ok++;}});return{a:a,ok:ok,n:T.list.length};}
function hue(T,si){return Math.round((si*360/Math.max(1,T.sets.length)+T.off)%360);}
/* ---------- text shaping ---------- */
function neat(o){/* Title-case / ALL-CAPS single words become lower case, like the app's own word cards */
  if(/[^\x00-\x7f]/.test(o)||o.length>34||/[.;:?]/.test(o))return o;
  var rest=o.slice(1);if(o===o.toUpperCase()&&/[A-Z]/.test(o))return o.toLowerCase();
  if(rest===rest.toLowerCase())return o.charAt(0).toLowerCase()+rest;return o;}
function wordy(q){var s=q.s;return s.split(/\s+/).length<=3||/synonym|antonym|opposite|similar meaning|meaning of|\bmeans?\b|nearest/i.test(s);}
var LEAD=/^(?:(?:what\s+is\s+|which\s+(?:one\s+)?is\s+|choose\s+|find\s+|indicate\s+)?(?:the\s+)?(?:most\s+likely\s+|correct\s+|most\s+nearly\s+)?)(?:synonym|antonym)\s+(?:of|for)\s+(?:the\s+)?(?:following\s+)?(?:word\s*:?\s*)?/i;
function target(s){/* "Synonym of ABANDON." -> "ABANDON" (only when nothing but the word is left) */
  var t=s.replace(LEAD,'');if(t===s)return null;
  t=t.replace(/^[\s'‘“"]+|[\s'’”"?.:\-]+$/g,'').replace(/\s+is$/i,'').replace(/[\s'’”"?.:\-]+$/g,'');
  return t&&t.split(/\s+/).length<=3&&t.length<=28&&!/[.?!,]/.test(t)?t:null;}
function stemNode(q){
  var s=q.s,tg=target(s),big=tg||(s.split(/\s+/).length<=3&&s.length<=28&&!/[.?]/.test(s.replace(/[.?]+$/,''))?s.replace(/[.?:\-\s]+$/,''):null);
  if(big)return h('div',{class:'word rex-w'},big===big.toUpperCase()?big.toLowerCase():big);
  var kids=[],re=/(^|[\s(])(['‘“"])([^'‘’“”"]{2,40})(['’”"])(?=[\s.,?!:;)\-]|$)|\b([A-Z]{3,})\b/g,last=0,m;
  while((m=re.exec(s))){
    if(m[5]){kids.push(s.slice(last,m.index));kids.push(h('b',{class:'hl'},m[5]));last=m.index+m[0].length;}
    else{kids.push(s.slice(last,m.index)+m[1]+m[2]);kids.push(h('b',{class:'hl'},m[3]));kids.push(m[4]);last=m.index+m[0].length;}}
  kids.push(s.slice(last));
  return h('p',{class:'rex-stem'},kids);}
function ghostLetter(q){var t=target(q.s)||q.s,m=/[A-Za-z]/.exec(t)||/[A-Za-z]/.exec(q.o[q.k]||'');return m?m[0].toUpperCase():'A';}
function ribColor(q){var x=lc(q.s),hh=2166136261;for(var i=0;i<x.length;i++){hh^=x.charCodeAt(i);hh=Math.imul(hh,16777619);}return RIB_PAL[(hh>>>0)%RIB_PAL.length];}
function bmList(T){return T.list.filter(function(q){return ST.bm[q.id];}).sort(function(a,b){return(ST.bm[b.id]|0)-(ST.bm[a.id]|0);});}
function qLabel(q){return(TP[q.tp].name.replace('Practice ',''))+' \u00b7 Set '+(q.si+1)+' \u00b7 Q'+(q.j+1);}
/* ---------- overlay + navigation ---------- */
var root=h('div',{id:'qbadm-root',class:'rex-root',hidden:true,'aria-label':'Admission'});
document.body.append(root);
var NAV=[],EXIT=false,TARGET=null,LOGO=null;
function open(tp){
  if(!TP[tp]||!root.hidden)return;
  root.hidden=false;document.documentElement.classList.add('rex-open');NAV=[{s:'sets',tp:tp}];
  try{history.pushState({rex:1},'');}catch(e){}
  draw();root.scrollTop=0;}
function closeRoot(){root.hidden=true;document.documentElement.classList.remove('rex-open');NAV=[];root.replaceChildren();}
function push(sc){NAV.push(sc);try{history.pushState({rex:NAV.length},'');}catch(e){}draw();root.scrollTop=0;}
function repl(sc){NAV[NAV.length-1]=sc;draw();root.scrollTop=0;}
function back(){try{history.back();}catch(e){popOne();}}
function popOne(){NAV.pop();if(!NAV.length){closeRoot();return;}draw();root.scrollTop=0;}
window.__qbAdmPop=function(){
  if(root.hidden)return false;
  if(EXIT){EXIT=false;NAV=[];closeRoot();return true;}
  if(TARGET!=null){var tg=TARGET;TARGET=null;NAV.length=tg+1;draw();root.scrollTop=0;return true;}
  popOne();return true;};
function exitAll(){EXIT=true;try{history.go(-NAV.length);}catch(e){EXIT=false;closeRoot();}}
function toDepth(i){return function(){var n=NAV.length-1-i;if(n<=0)return;TARGET=i;try{history.go(-n);}catch(e){TARGET=null;}};}
function logoHTML(){if(LOGO==null){var m=document.querySelector('#app .brand .mark');LOGO=m?m.innerHTML:'';}return LOGO;}
function isDark(){var r=document.documentElement,t=r.getAttribute('data-theme');return t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);}
function topbar(crumbs){
  var cr=[];
  crumbs.forEach(function(c,i){cr.push(h('span',{class:'sep'},'/'));
    if(i===crumbs.length-1||!c[1])cr.push(h('span',{class:'here'},c[0]));
    else cr.push(h('button',{type:'button',class:i===0?'cf':null,onclick:c[1]},c[0]));});
  return h('header',{class:'top'},h('div',{class:'top-in'},
    h('div',{class:'row lg',style:'gap:6px;flex-wrap:nowrap;min-width:0'},
      h('button',{class:'iconbtn backbtn',type:'button','aria-label':'Go back',title:'Back',onclick:back},icon('left')),
      h('button',{class:'brand',type:'button',onclick:exitAll,'aria-label':'IQRA VOCAB home'},h('span',{class:'mark logo',html:logoHTML()}),h('span',{class:'bname'},'IQRA VOCAB')),
      h('div',{class:'crumbs'},cr)),
    h('div',{class:'tools'},h('button',{class:'iconbtn',type:'button','aria-label':'Switch light and dark theme',onclick:function(){var b=document.getElementById('themeBtn');if(b)b.click();setTimeout(function(){if(!root.hidden)draw(true);},60);}},icon(isDark()?'sun':'moon')))));}
function draw(keep){
  var sc=NAV[NAV.length-1];if(!sc)return;
  var y=root.scrollTop;
  var out={sets:setsScreen,learn:learnScreen,done:doneScreen}[sc.s](sc);
  root.replaceChildren(out.top,out.main);
  if(out.bar)root.append(out.bar);
  if(out.nav)root.append(out.nav);
  if(keep)root.scrollTop=y;
  if(out.after)out.after();}
/* ---------- screen 1: the sets ---------- */
function ring(T,si,size){
  var qs=T.sets[si],n=qs.length,c=size/2,r=size/2-5,arcs='';
  qs.forEach(function(q,i){
    var a0=(i*360/n-90+2.2)*Math.PI/180,a1=((i+1)*360/n-90-2.2)*Math.PI/180,v=ST.a[q.id],cl=v==null?'b0':(v===q.k?'b4':'b2');
    arcs+='<path class="seg '+cl+'" d="M'+(c+r*Math.cos(a0)).toFixed(2)+' '+(c+r*Math.sin(a0)).toFixed(2)+'A'+r+' '+r+' 0 0 1 '+(c+r*Math.cos(a1)).toFixed(2)+' '+(c+r*Math.sin(a1)).toFixed(2)+'"/>';});
  return h('span',{html:'<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true">'+arcs+'</svg>',style:'display:block;line-height:0'});}
function firstIdx(T,si){var qs=T.sets[si];for(var i=0;i<qs.length;i++)if(ST.a[qs[i].id]==null)return i;return 0;}
function setsScreen(sc){
  var T=TP[sc.tp],tot=typeStat(T),pct=Math.round(tot.a/Math.max(1,tot.n)*100),cont=0;
  for(var s=0;s<T.sets.length;s++){var x=setStat(T,s);if(x.a<x.n){cont=s;break;}}
  var hero=h('section',{class:'hero hero-folder'},
    h('div',{class:'card today fcard'},
      h('div',{class:'stack',style:'gap:10px'},
        h('span',{class:'eyebrow'},T.name),
        h('div',{class:'fbig'},h('b',null,pct+'%'),h('span',null,'progress')),
        h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct),'aria-label':T.name+' progress'},h('i',{style:'width:'+pct+'%'})),
        h('div',{class:'fcap'},tot.a+' of '+tot.n+' answered')),
      h('button',{class:'linkbtn',type:'button',onclick:function(){push({s:'learn',tp:sc.tp,si:cont,idx:firstIdx(T,cont)});}},(tot.a?'Continue':'Open')+' Set '+(cont+1)+'  \u2192'),
      h('div',{class:'stats'},
        h('div',null,h('b',null,String(tot.ok)),h('span',null,'correct')),
        h('div',null,h('b',null,String(tot.a-tot.ok)),h('span',null,'missed')),
        h('div',null,h('b',null,String(T.sets.length)),h('span',null,'sets of 25')))));
  var tiles=h('div',{class:'sets'},T.sets.map(function(qs,si){
    var x=setStat(T,si),p=Math.round(x.a/x.n*100);
    return h('button',{class:'tile rex-tile',type:'button',style:'--h:'+hue(T,si),onclick:function(){push({s:'learn',tp:sc.tp,si:si,idx:firstIdx(T,si)});},'aria-label':'Set '+(si+1)+', '+x.a+' of '+x.n+' answered'},
      h('span',{class:'ringbox'},ring(T,si,76),h('span',{class:'num'},String(si+1))),
      h('span',{class:'meta'},h('b',null,'Set '+(si+1)),h('span',null,x.n+' Qs \u00b7 '+p+'%')));}));
  var nb=bmList(T).length;
  var bmBtn=h('button',{class:'btn rex-bmb',type:'button',onclick:function(){var l=bmList(T);if(!l.length){toast('No bookmarks yet. Tap Bookmark on any question.');return;}push({s:'learn',tp:sc.tp,list:l,idx:0});}},h('span',{class:'c'},h('i',{class:'gra-bk'})),'Bookmarked questions'+(nb?' ('+nb+')':''));
  return{top:topbar([[T.name]]),main:h('main',{class:'wrap'},hero,h('div',{class:'rex-acts',style:'margin-top:12px'},bmBtn),h('div',{class:'sec-title'},h('div',{class:'pdfh'},h('h2',null,'All sets'),(window.IQPDF3&&IQPDF3.rexButton)?IQPDF3.rexButton(sc.tp):null)),tiles)};}
/* ---------- screen 2: one question ---------- */
function lnNav(canPrev,onPrev,onNext,canNext){
  var slide=function(d,f){return function(){f();var c=root.querySelector('main .wcard');if(c)c.classList.add(d>0?'ln-r':'ln-l');};};
  var prev=slide(-1,onPrev),next=slide(1,onNext);
  var ar=function(c,l,d,f,off){return h('button',{class:'ln-arrow '+c,type:'button','aria-label':l,disabled:off?true:null,onclick:f},
    h('span',{html:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>',style:'display:inline-flex'}));};
  var nav=h('div',{class:'ln-nav'},ar('l','Previous question','m15 18-6-6 6-6',prev,!canPrev),ar('r','Next question','m9 18 6-6-6-6',next,!canNext));
  nav._ln={prev:canPrev?prev:null,next:canNext?next:null};
  return nav;}
function refBtns(q){
  return (q.pl?[h('span',{class:'iq-pl'},'Priority labelled')]:[]).concat(String(q.r||'').split(/\s*;\s*/).filter(Boolean).map(function(name){
    var b=h('button',{type:'button',class:'rex-ref','aria-expanded':'false','aria-label':'Exam reference: '+name,title:name,onclick:function(e){e.stopPropagation();var o=!b.classList.contains('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));}},
      h('span',{html:svgI('book',12),style:'display:inline-flex'}),h('span',{class:'tx'},name));
    return b;}));}
function learnScreen(sc){
  var T=TP[sc.tp],isList=!!sc.list,qs=isList?sc.list:T.sets[sc.si],n=qs.length,q=qs[sc.idx],sel=ST.a[q.id],checked=sel!=null;
  var st=isList?null:setStat(T,sc.si),pc=isList?Math.round((sc.idx+1)/n*100):Math.round(st.a/n*100);
  var opts=q.o.map(function(txt,i){
    var on=sel===i,cls='copt';
    if(checked){cls+=' done';if(i===q.k)cls+=' ok';else if(on)cls+=' no';else cls+=' dim';}
    var pick=function(){if(ST.a[q.id]!=null)return;ST.a[q.id]=i;save();try{var mi='rx|'+q.id;if(i===q.k)IQQM.ok(mi);else IQQM.add({id:mi,s:'Q. Bank',q:String(q.s),o:q.o.map(function(t){var d=document.createElement('div');d.append(neat(t));return d.textContent}),a:[q.k]})}catch(e){console.warn('qmiss',e)}sc.fresh=true;draw(true);};
    return h('div',{class:cls,role:'radio','aria-checked':String(on),tabindex:'0',onclick:pick,onkeydown:function(e){if(e.target===this&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick();}}},
      h('span',{class:'k'},checked&&i===q.k?icon('check'):checked&&on?icon('x'):LET.charAt(i).toUpperCase()),
      h('span',{class:'t'},neat(txt)));});
  var fb=null;
  if(checked){
    var ok=sel===q.k;
    fb=h('section',{class:'fb '+(ok?'ok':'no'),id:'rex-fb'},
      h('h3',null,icon(ok?'check':'x'),ok?iqSay(1):iqSay(0)),
      h('div',{class:'fbm'},
        h('div',null,h('span',{class:'lab'},'Correct answer'),h('p',null,LET.charAt(q.k).toUpperCase()+')  '+neat(q.o[q.k]))),
        (q.e?h('div',{style:'grid-column:1/-1'},h('span',{class:'lab'},'Explanation'),h('p',{class:'rex-lp'},q.e)):null)),
      ok?null:h('div',{class:'chosen'},'You chose ',h('b',null,LET.charAt(sel).toUpperCase()+') '+neat(q.o[sel]))));}
  /* bookmark ribbon, note and V-card, like the GRE Analogy card */
  var bmOn=!!ST.bm[q.id],ribNew=bmOn&&!RIBSHOWN[q.id];if(bmOn)RIBSHOWN[q.id]=1;else delete RIBSHOWN[q.id];
  var rib=bmOn?h('div',{class:'v7-rib','aria-hidden':'true',style:'--v7-rc:'+ribColor(q)+(ribNew?'':';animation:none')},h('i')):null;
  var hasNote=!!(ST.notes[q.id]&&ST.notes[q.id].trim());
  var noteBtn=h('button',{type:'button',class:'say tgb lb-note','aria-label':'Your note for this question',title:'Note',onclick:function(e){e.stopPropagation();openNote(q);}},h('img',{src:NOTE_IMG,alt:'',draggable:'false'}),h('i',{class:'dot',hidden:hasNote?null:true}));
  var vBtn=h('button',{class:'vcdl',type:'button','aria-label':'Make a V-card of this question',title:'V-card',html:VCICON,onclick:function(e){e.stopPropagation();vcardOpen(q);}});
  var card=h('article',{class:'card wcard rex-qc',style:'--h:'+hue(T,q.si)+';--v7-rc:'+ribColor(q)},
    h('div',{class:'ghl','aria-hidden':'true'},h('span',{class:'ghost ar'},'\u0625\u0642\u0631\u0623'),h('span',{class:'ghost'},ghostLetter(q))),
    h('div',{class:'head'},h('div',{class:'stack',style:'gap:8px;width:100%'},
      h('div',{class:'rex-top'},h('div',{class:'rex-tl'},h('span',{class:'pill brand'},'Set '+(q.si+1)+' \u00b7 Q'+(q.j+1)),refBtns(q)),
        h('div',{class:'tgw'},h('div',{class:'lb-tg'},noteBtn),h('div',{class:'sayc'},vBtn))),
      stemNode(q))),
    h('div',{class:'prompt'},wordy(q)?(q.pr||T.prompt):'Choose the best answer'),
    h('div',{class:'rex-opts',role:'radiogroup','aria-label':'Options'},opts),
    fb,rib);
  function go(d){var j=sc.idx+d;if(j<0||j>=n)return;sc.idx=j;draw();root.scrollTop=0;}
  function fin(){if(isList)back();else repl({s:'done',tp:sc.tp,si:sc.si});}
  var head=h('div',{class:'pbar'},
    h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pc)},h('i',{style:'width:'+pc+'%'})),
    h('small',null,(sc.idx+1)+' / '+n));
  var lb=function(cls,ic,txt,fn){return h('button',{type:'button',class:'lb-b '+cls,onclick:fn,'aria-label':txt},h('span',{class:'c',html:svgI(ic,14)}),h('span',{class:'t'},txt));};
  var last=sc.idx>=n-1,first;
  if(!checked)first=lb('learn','right',last?'Skip & finish':'Skip',function(){if(last)fin();else go(1);});
  else first=lb('know','right',last?'Finish':'Next question',function(){if(last)fin();else go(1);});
  var bkBtn=h('button',{type:'button',class:'lb-b gra-bm'+(bmOn?' on':''),'aria-pressed':String(bmOn),'aria-label':bmOn?'Remove bookmark':'Bookmark',onclick:function(){
    var now=!ST.bm[q.id];if(now)ST.bm[q.id]=Date.now();else delete ST.bm[q.id];save();
    bkBtn.classList.toggle('on',now);bkBtn.setAttribute('aria-pressed',String(now));bkBtn.setAttribute('aria-label',now?'Remove bookmark':'Bookmark');
    var old=card.querySelector(':scope>.v7-rib');
    if(now){if(!old){RIBSHOWN[q.id]=1;card.append(h('div',{class:'v7-rib','aria-hidden':'true',style:'--v7-rc:'+ribColor(q)},h('i')));}}
    else if(old){old.remove();delete RIBSHOWN[q.id];}}},h('span',{class:'c'},h('i',{class:'gra-bk'})),h('span',{class:'t'},'Bookmark'));
  var bar=h('div',{class:'navrow sbar',style:'justify-content:flex-end'},h('div',{class:'mid lb-mid'},bkBtn,first));
  return{top:topbar(isList?[[T.name,toDepth(0)],['Bookmarked questions']]:[[T.name,toDepth(0)],['Set '+(sc.si+1)]]),
    main:h('main',{class:'wrap rex-pad-b'},head,card),bar:bar,nav:lnNav(sc.idx>0,function(){go(-1);},function(){go(1);},sc.idx<n-1),
    after:function(){if(sc.fresh){sc.fresh=false;var f=document.getElementById('rex-fb');if(f)f.scrollIntoView({block:'nearest',behavior:'smooth'});}}};}
var RIBSHOWN={};
/* ---------- note (same card as the app's lesson-card note) ---------- */
var NOTE_CLOSE=null;
function openNote(q){
  if(NOTE_CLOSE)NOTE_CLOSE();
  var prev=document.activeElement,bo=document.body.style.overflow,word=target(q.s)||q.s;
  var area=h('textarea',{class:'lbn-area',rows:'7',maxlength:'800',placeholder:'Write what helps you remember this question\u2026','aria-label':'Your note for '+word});area.value=ST.notes[q.id]||'';
  var count=h('span',{class:'lbn-count'}),upd=function(){count.textContent=area.value.length+' / 800';};area.addEventListener('input',upd);upd();
  var x=h('button',{type:'button',class:'lbn-x','aria-label':'Close',onclick:function(){close();}},'\u00d7');
  var sv=h('button',{type:'button',class:'lbn-save',onclick:function(){
    var v=area.value.trim()?area.value:'';if(v)ST.notes[q.id]=v;else delete ST.notes[q.id];save();
    sv.classList.add('ok');sv.textContent='Saved \u2713';setTimeout(function(){close();if(!root.hidden)draw(true);},420);}},'Save note');
  var clr=(ST.notes[q.id]||'').trim()?h('button',{type:'button',class:'lbn-clear',onclick:function(){area.value='';upd();area.focus({preventScroll:true});}},'Clear'):null;
  var box=h('div',{class:'lbn-card',role:'dialog','aria-modal':'true','aria-label':'Note for '+word,style:'--h:'+hue(TP[q.tp],q.si)},
    h('div',{class:'lbn-h'},h('span',{class:'lbn-ic'},h('img',{src:NOTE_IMG,alt:'',draggable:'false'})),h('div',null,h('small',null,'YOUR NOTE'),h('b',null,word)),x),
    area,h('div',{class:'lbn-f'},count,clr,h('button',{type:'button',class:'lbn-cancel',onclick:function(){close();}},'Cancel'),sv));
  var ov=h('div',{class:'lbn-ov'},h('div',{class:'lbn-scrim',onclick:function(){close();}}),box);
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  function onk(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  function close(){document.removeEventListener('keydown',onk,true);ov.remove();document.body.style.overflow=bo;NOTE_CLOSE=null;if(prev&&prev.focus)try{prev.focus({preventScroll:true});}catch(e){}}
  document.body.style.overflow='hidden';document.body.append(ov);document.addEventListener('keydown',onk,true);NOTE_CLOSE=close;
  setTimeout(function(){try{area.focus({preventScroll:true});area.setSelectionRange(area.value.length,area.value.length);}catch(e){}},60);}
/* ---------- V-card ---------- */
var VC_RT=[{id:'1:1',name:'Square',w:1,h:1,use:'Instagram & Facebook posts, WhatsApp, profile grids'},{id:'4:5',name:'Portrait',w:4,h:5,use:'Instagram & Facebook feed posts (taller, takes more of the screen)'},{id:'3:4',name:'Grid',w:3,h:4,use:'Instagram profile grid, Threads'},{id:'4:3',name:'Classic',w:4,h:3,use:'Slides, iPad, classic photo'}];
var VC_FMT=[['png','PNG','image/png'],['jpg','JPG','image/jpeg'],['webp','WebP','image/webp']];
var vcS={get:function(k,d){try{var v=localStorage.getItem('vc.'+k);return v==null?d:v;}catch(e){return d;}},set:function(k,v){try{localStorage.setItem('vc.'+k,v);}catch(e){}}};
var VC_OPEN=null,FW='"VF Ragnar Gothic","Bricolage Grotesque","Segoe UI",system-ui,sans-serif',FB='"VF Hasan Uttaradhikar","Hind Siliguri","Noto Sans Bengali","Nirmala UI",sans-serif',FS='"VF Literata","Newsreader","Iowan Old Style",Georgia,serif';
function vcDim(r){var a=r[0]/r[1];return a>=1?[1000*a,1000]:[1000,1000/a];}
function vcLoad(){var L=function(d,t){return document.fonts?document.fonts.load(d,t).catch(function(){}):Promise.resolve();},p=[];
  try{if(window.VCard&&VCard._load)p.push(VCard._load());}catch(e){}
  p.push(L('700 100px "Bricolage Grotesque"','abcABC'),L('500 30px "Literata"','abcABC'),L('500 30px "Hind Siliguri"','\u0987\u09ac\u09be\u0982\u09b2\u09be'),L('700 30px "Noorehira"','\u0625'));
  return Promise.all(p).then(function(){return document.fonts&&document.fonts.ready;}).catch(function(){});}
function vcRR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function vcLS(c,px){if('letterSpacing' in c)c.letterSpacing=px+'px';}
function vcWrap(c,text,maxW){var ws=String(text||'').trim().split(/\s+/),lines=[],cur='';
  ws.forEach(function(w){var t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>maxW){lines.push(cur);cur=w;}else cur=t;});if(cur)lines.push(cur);return lines;}
function vcDraw(cv,N,o,bg){
  var Q=o.q,dm=vcDim(o.ratio),BW=dm[0],BH=dm[1],T=o.theme||{},P=TP[Q.tp];
  var C={ink:T.ink||'#0f172a',ink2:T.ink2||'#475569',brand:T.brand||'#0f8a5f',amber:T.amber||'#f5a300',box:T.box||'rgba(255,255,255,.7)',lab:T.lab||'#64748b',ghost:T.ghost||'rgba(15,138,95,.09)',frame:T.frame||'#0f8a5f'};
  var UI='"Instrument Sans","Segoe UI",system-ui,sans-serif',AR='"Noorehira","Scheherazade New","Amiri",serif',DISP='"Bricolage Grotesque","Segoe UI",system-ui,sans-serif';
  cv.width=Math.round(N*BW/1000);cv.height=Math.round(N*BH/1000);
  var c=cv.getContext('2d');c.setTransform(N/1000,0,0,N/1000,0,0);c.textBaseline='alphabetic';
  c.fillStyle='#fff';c.fillRect(0,0,BW,BH);if(bg)c.drawImage(bg,0,0,BW,BH);
  /* ghost letters */
  c.save();c.globalAlpha=.68;c.fillStyle=C.ghost;c.textAlign='right';c.font='800 560px '+DISP;vcLS(c,-28);c.fillText(ghostLetter(Q),BW+34,BH+70);vcLS(c,0);
  c.direction='rtl';c.textAlign='right';c.font='700 460px '+AR;c.fillText('\u0625\u0642\u0631\u0623',BW+10,330);c.restore();
  if(o.line){c.fillStyle=C.frame;vcRR(c,BW-9,BH/2-220,18,440,9);c.fill();}
  if(o.border){c.save();c.strokeStyle=C.frame;c.lineWidth=3.2;vcRR(c,24,24,BW-48,BH-48,34);c.stroke();c.globalAlpha=.55;c.lineWidth=1.3;vcRR(c,37,37,BW-74,BH-74,24);c.stroke();c.restore();}
  var PX=68,CW=BW-PX*2;
  var head='REAL EXAM \u00b7 '+P.name.replace('Practice ','').toUpperCase()+' \u00b7 SET '+(Q.si+1)+' \u00b7 Q'+(Q.j+1);
  c.fillStyle=C.amber;vcRR(c,PX,86,22,7,3.5);c.fill();
  c.fillStyle=C.brand;c.font='700 24px '+UI;vcLS(c,4);c.textAlign='left';c.fillText(head,PX+34,98);var hEnd=PX+34+c.measureText(head).width;vcLS(c,0);
  if(o.ar){var A='\u0627\u0642\u0631\u0623 \u0628\u0627\u0633\u0645 \u0631\u0628\u0643 \u0627\u0644\u0630\u064a \u062e\u0644\u0642',as=34;c.save();c.direction='rtl';c.textAlign='right';if('wordSpacing' in c)c.wordSpacing='12px';c.font='400 '+as+'px '+AR;
    var room=BW-PX-hEnd-28;while(as>20&&c.measureText(A).width>room){as--;c.font='400 '+as+'px '+AR;}c.fillStyle=C.ink2;c.fillText(A,BW-PX,102);c.restore();}
  /* footer */
  var FT=BH-106,FC=FT+29,FH=42;
  c.font='700 22px '+DISP;vcLS(c,.3);
  var nameW=c.measureText('IQRA VOCAB').width,LS=30,lx=PX-14+9,pw1=9+LS+10+nameW+20;
  c.fillStyle=C.box;vcRR(c,PX-14,FC-FH/2,pw1,FH,FH/2);c.fill();
  try{if(window.VCard&&VCard._logo)VCard._logo(c,lx,FC-LS/2,LS,T);}catch(e){}
  c.fillStyle=C.ink;c.textAlign='left';c.fillText('IQRA VOCAB',lx+LS+10,FC+8);vcLS(c,0);
  c.font='600 16px '+UI;vcLS(c,3);
  var tag='LEARN WITH PASSION',tw2=c.measureText(tag).width+36;
  c.fillStyle=C.box;vcRR(c,BW-PX+14-tw2,FC-21,tw2,42,21);c.fill();
  c.fillStyle=C.lab;c.textAlign='right';c.fillText(tag,BW-PX-4,FC+6);vcLS(c,0);
  c.textAlign='left';
  /* body: measured at scale s, drawn once it fits */
  var top=134,bot=BH-128,avail=bot-top,showAns=o.ans||o.exp,tg=target(Q.s),bigWord=tg||(Q.s.split(/\s+/).length<=3&&Q.s.length<=28?Q.s.replace(/[.?:\-\s]+$/,''):null);
  var refs=String(Q.r||'').split(/\s*;\s*/).filter(Boolean),prompt=wordy(Q)?(Q.pr||P.prompt):'Choose the best answer';
  function lay(s,d){
    var y=top,rf=Math.round(21*s),rh=Math.round(36*s),x=PX;
    /* exam reference chips */
    c.font='700 '+rf+'px '+UI;vcLS(c,.4);
    refs.forEach(function(r){var tx=r,mw=CW-rf*2;while(tx.length>6&&c.measureText(tx).width>mw)tx=tx.slice(0,-2);if(tx!==r)tx=tx.replace(/\s+$/,'')+'\u2026';
      var w=c.measureText(tx).width+rf*1.6;if(x>PX&&x+w>PX+CW){x=PX;y+=rh+8*s;}
      if(d){c.save();vcRR(c,x,y,w,rh,rh*.3);c.globalAlpha=.16;c.fillStyle=C.brand;c.fill();c.globalAlpha=.5;c.lineWidth=1.6;c.strokeStyle=C.brand;c.stroke();c.restore();c.fillStyle=C.brand;c.textAlign='left';c.fillText(tx,x+rf*.8,y+rh*.5+rf*.34);}
      x+=w+10*s;});
    vcLS(c,0);y+=rh+22*s;
    /* the question */
    if(bigWord){var ws=Math.round(150*s);do{c.font='700 '+ws+'px '+FW;vcLS(c,-.02*ws);var w0=c.measureText(bigWord.toLowerCase()===bigWord||bigWord!==bigWord.toUpperCase()?bigWord:bigWord.toLowerCase()).width;ws-=2;}while(ws>52*s&&w0>CW);ws+=2;
      var bw=bigWord===bigWord.toUpperCase()?bigWord.toLowerCase():bigWord;
      if(d){c.fillStyle=C.ink;c.textAlign='left';c.font='700 '+ws+'px '+FW;vcLS(c,-.02*ws);c.fillText(bw,PX,y+ws*.8);}vcLS(c,0);y+=ws*1.0+14*s;}
    else{var sf=Math.round(44*s),lh=sf*1.45;c.font='600 '+sf+'px '+FS;var ln=vcWrap(c,Q.s,CW);
      if(d){c.fillStyle=C.ink;c.textAlign='left';c.font='600 '+sf+'px '+FS;ln.forEach(function(t,k){c.fillText(t,PX,y+lh*.78+k*lh);});}y+=ln.length*lh+10*s;}
    /* prompt */
    var pf=Math.round(22*s);c.font='700 '+pf+'px '+UI;vcLS(c,3);if(d){c.fillStyle=C.lab;c.textAlign='left';c.fillText(prompt.toUpperCase(),PX,y+pf);}vcLS(c,0);y+=pf+22*s;
    /* options */
    var of=Math.round(38*s),bd=Math.round(54*s),pad=Math.round(11*s),gap=Math.round(14*s);
    Q.o.forEach(function(t,i){
      var tx=neat(t);c.font='600 '+of+'px '+FW;var lines=vcWrap(c,tx,CW-bd-pad*4);var lh=of*1.25,rh2=Math.max(bd+pad*2,lines.length*lh+pad*2.4);
      var okk=showAns&&i===Q.k;
      if(d){c.save();vcRR(c,PX,y,CW,rh2,rh2>bd+pad*2.4?24:rh2*.32);c.fillStyle=okk?'rgba(16,185,129,.20)':C.box;c.fill();c.lineWidth=okk?3.2:1.6;c.strokeStyle=okk?'#10b981':C.frame;c.globalAlpha=okk?1:.35;c.stroke();c.restore();
        var by=y+(rh2-bd)/2;c.fillStyle=okk?'#10b981':C.brand;c.globalAlpha=okk?1:.14;vcRR(c,PX+pad,by,bd,bd,bd*.3);c.fill();c.globalAlpha=1;
        c.fillStyle=okk?'#fff':C.brand;c.font='700 '+Math.round(bd*.5)+'px '+FW;c.textAlign='center';c.fillText(okk?'\u2713':LET.charAt(i).toUpperCase(),PX+pad+bd/2,by+bd*.68);
        c.font='600 '+of+'px '+FW;c.textAlign='left';c.fillStyle=okk?'#047857':C.ink;lines.forEach(function(l,k){c.fillText(l,PX+pad*2+bd,y+rh2/2-(lines.length-1)*lh/2+k*lh+of*.34);});}
      y+=rh2+gap;});
    /* explanation */
    if(o.exp&&Q.e){var ef=Math.round(30*s),eh=ef*1.6,room=bot-y-gap,max=Math.max(0,Math.floor((room-ef*2.2)/eh));
      c.font='500 '+ef+'px '+FB;var el=vcWrap(c,q2(Q.e),CW-ef*2);
      if(!d)return y+el.length*eh+ef*2.4-bot+top+gap;
      if(max<1)return 0;if(el.length>max){el=el.slice(0,max);el[max-1]=el[max-1].replace(/\s+\S*$/,'')+' \u2026';}
      var ph=el.length*eh+ef*1.9;c.save();vcRR(c,PX,y,CW,ph,22);c.globalAlpha=.13;c.fillStyle=C.brand;c.fill();c.globalAlpha=.4;c.lineWidth=1.6;c.strokeStyle=C.brand;c.stroke();c.restore();
      c.fillStyle=C.brand;c.font='700 '+Math.round(ef*.62)+'px '+UI;vcLS(c,3);c.fillText('EXPLANATION',PX+ef,y+ef*.95);vcLS(c,0);
      c.font='500 '+ef+'px '+FB;c.fillStyle=C.ink;el.forEach(function(t,k){c.fillText(t,PX+ef,y+ef*1.55+eh*.55+k*eh);});y+=ph;}
    return y-bot;}
  function q2(e){return String(e||'').replace(/\s+/g,' ');}
  var s=1;while(s>.52&&lay(s,false)>0)s-=.04;
  lay(s,true);}
function vcardOpen(q){
  if(VC_OPEN)return;
  if(!window.VCard||!VCard.themes){toast('The V-card tool is not available here.');return;}
  var THEMES=VCard.themes,prev=document.activeElement;
  var rt=VC_RT.filter(function(r){return r.id===vcS.get('ratio','1:1');})[0]||VC_RT[0];
  var st={theme:THEMES.filter(function(t){return t.id===vcS.get('theme','iqcream');})[0]||THEMES[0],fmt:(VC_FMT.filter(function(f){return f[0]===vcS.get('fmt','png');})[0]||VC_FMT[0])[0],rt:rt,ratio:[rt.w,rt.h],
    ans:vcS.get('rx.ans','0')==='1',exp:vcS.get('rx.exp','0')==='1',ar:vcS.get('gv.ar','1')==='1',border:vcS.get('v2border','0')==='1',line:vcS.get('v2line','1')==='1',q:q};
  var cv=h('canvas',{role:'img','aria-label':'Preview of the question card'});
  var fname=h('div',{class:'vc-fname'}),cvWrap=h('div',{class:'vc-cv-wrap'},cv),sub=h('small',null,qLabel(q));
  var RES=1600,dims=function(){var d=vcDim(st.ratio),k=RES/1000;return[Math.round(d[0]*k),Math.round(d[1]*k)];};
  var fileName=function(){return 'real-exam-'+q.tp+'-s'+(q.si+1)+'-q'+(q.j+1)+(st.ans||st.exp?'-answer':'')+'.'+st.fmt;};
  var tok=0,raf=0;
  function syncNames(){fname.textContent=fileName()+' \u00b7 '+dims()[0]+' \u00d7 '+dims()[1]+' px';}
  async function art(){var d=vcDim(st.ratio);return await VCard._art(st.theme,d[0],d[1]).promise;}
  async function paint(){var t=++tok;await vcLoad();var im=await art();if(t!==tok)return;vcDraw(cv,1080,st,im);}
  var redraw=function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(paint);syncNames();};
  var thWrap=h('div',{class:'vc-themes',role:'group','aria-label':'Card background'}),lockUntil=0,scrRaf=0;
  var centreOn=function(b,smooth){var r=thWrap.getBoundingClientRect(),qq=b.getBoundingClientRect();thWrap.scrollTo({left:Math.max(0,thWrap.scrollLeft+(qq.left+qq.width/2)-(r.left+r.width/2)),behavior:smooth?'smooth':'auto'});};
  function pick(t){if(t===st.theme)return;st.theme=t;vcS.set('theme',t.id);[].forEach.call(thWrap.children,function(x,i){x.setAttribute('aria-pressed',String(THEMES[i]===t));});redraw();}
  function syncMiddle(){var r=thWrap.getBoundingClientRect();if(!r.width)return;var mid=r.left+r.width/2,best=0,bd=1e9;
    [].forEach.call(thWrap.children,function(b,i){var qq=b.getBoundingClientRect(),d=Math.abs(qq.left+qq.width/2-mid);if(d<bd){bd=d;best=i;}});pick(THEMES[best]);}
  THEMES.forEach(function(t){
    var im=h('img',{alt:'',src:VCard._art(t).url,loading:'lazy'});
    var b=h('button',{class:'vc-th',type:'button','aria-pressed':String(t===st.theme),title:t.name,onclick:function(){lockUntil=Date.now()+650;pick(t);centreOn(b,true);setTimeout(syncMiddle,680);}},im,h('span',null,t.name));thWrap.append(b);});
  thWrap.addEventListener('scroll',function(){if(Date.now()<lockUntil)return;cancelAnimationFrame(scrRaf);scrRaf=requestAnimationFrame(syncMiddle);},{passive:true});
  var fmtSeg=h('div',{class:'vc-seg fmt',role:'group','aria-label':'File format'});
  VC_FMT.forEach(function(a){fmtSeg.append(h('button',{class:'vc-chip sm',type:'button','aria-pressed':String(a[0]===st.fmt),onclick:function(){st.fmt=a[0];vcS.set('fmt',a[0]);[].forEach.call(fmtSeg.children,function(x,i){x.setAttribute('aria-pressed',String(VC_FMT[i][0]===st.fmt));});syncNames();}},a[1]));});
  var rtWrap=h('div',{class:'vc-rts',role:'group','aria-label':'Card size'}),rtNote=h('p',{class:'vc-note vc-rt-note'});
  function syncRt(){[].forEach.call(rtWrap.children,function(b,i){b.setAttribute('aria-pressed',String(VC_RT[i]===st.rt));});
    rtNote.textContent=st.rt.name+' \u00b7 '+st.rt.id+' \u2014 '+st.rt.use;cvWrap.style.setProperty('--vc-ar',st.rt.w+' / '+st.rt.h);cvWrap.style.setProperty('--vc-a',String(st.rt.w/st.rt.h));}
  VC_RT.forEach(function(r){var m=Math.max(r.w,r.h),iw=Math.round(14*r.w/m),ih=Math.round(14*r.h/m);
    rtWrap.append(h('button',{class:'vc-rt',type:'button','aria-pressed':String(r===st.rt),title:r.name+' '+r.id+' \u2014 '+r.use,onclick:function(){if(r===st.rt)return;st.rt=r;st.ratio=[r.w,r.h];vcS.set('ratio',r.id);syncRt();redraw();}},
      h('span',{class:'ic'},h('i',{style:'width:'+iw+'px;height:'+ih+'px'})),h('span',{class:'tx'},h('b',null,r.name),h('small',null,r.id))));});
  syncRt();
  var sw=function(label,key,sk){var b=h('button',{class:'vc-sw',type:'button',role:'switch','aria-checked':String(st[key]),onclick:function(){st[key]=!st[key];b.setAttribute('aria-checked',String(st[key]));vcS.set(sk,st[key]?'1':'0');redraw();}},h('b',null,label),h('i'));return b;};
  var canShare=!!window.IQSHARE;
  async function render(){await vcLoad();var im=await art(),out=document.createElement('canvas');vcDraw(out,RES,st,im);var mime=VC_FMT.filter(function(x){return x[0]===st.fmt;})[0][2];return await new Promise(function(r){out.toBlob(r,mime,.95);});}
  function vtoast(m){var t=h('div',{class:'vc-toast',role:'status'},m);document.body.append(t);setTimeout(function(){t.remove();},3200);}
  var ICON_DL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/></svg>';
  var ICON_SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>';
  var dl=h('button',{class:'vc-btn',type:'button',onclick:async function(){dl.disabled=true;
    try{var blob=await render();if(!blob)throw new Error('The browser could not create this image.');var url=URL.createObjectURL(blob),a=h('a',{href:url,download:fileName()});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},4000);vtoast('Saved '+fileName());}
    catch(e){vtoast(e.message||'Could not save the card.');}dl.disabled=false;}},h('span',{html:ICON_DL,style:'display:inline-flex'}),'Save to device');
  var shareBtn=canShare?h('button',{class:'vc-btn alt',type:'button',onclick:async function(){try{var blob=await render();if(!blob)throw 0;await window.IQSHARE([{blob:blob,name:fileName()}],'Real exam question');}catch(e){vtoast('Sharing is not available here.');}}},h('span',{html:ICON_SH,style:'display:inline-flex'}),'Share'):null;
  var panel=h('div',{class:'vc-panel',role:'dialog','aria-modal':'true','aria-label':'Create question card'},
    h('div',{class:'vc-top'},h('div',null,h('h3',null,'Create V-card'),sub),h('button',{class:'vc-x',type:'button','aria-label':'Close',onclick:close,html:svgI('x',18)})),
    h('div',{class:'vc-body'},h('div',{class:'vc-stage'},cvWrap,fname),
      h('div',{class:'vc-ctl'},
        h('div',{class:'vc-sec'},h('label',null,'Background',h('span',{class:'vc-swipe'},'swipe \u2194 \u00b7 middle one is used')),thWrap),
        h('div',{class:'vc-sec'},h('label',null,'Card size'),rtWrap,rtNote),
        h('div',{class:'vc-sws'},h('div',{class:'vc-two'},sw('Show correct answer','ans','rx.ans'),sw('Show explanation','exp','rx.exp')),h('div',{class:'vc-two'},sw('Premium border','border','v2border'),sw('Side line','line','v2line')),h('div',{class:'vc-two'},sw('Quranic verse (top right)','ar','gv.ar'))),
        h('div',{class:'vc-sec'},h('label',null,'Save as'),fmtSeg))),
    h('div',{class:'gra-fsave'},dl,shareBtn));
  var ov=h('div',{class:'vc-ov'},h('div',{class:'vc-scrim',onclick:close}),panel);
  function onKey(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  var bodyOv=document.body.style.overflow;
  function close(){document.removeEventListener('keydown',onKey,true);cancelAnimationFrame(raf);ov.remove();document.body.style.overflow=bodyOv;VC_OPEN=null;if(prev&&prev.focus)try{prev.focus();}catch(e){}}
  document.body.style.overflow='hidden';
  ['touchstart','touchend','touchcancel'].forEach(function(ev){ov.addEventListener(ev,function(e){e.stopPropagation();},{passive:true});});
  document.body.append(ov);document.addEventListener('keydown',onKey,true);VC_OPEN={close:close};
  syncNames();paint();setTimeout(function(){var b=thWrap.querySelector('[aria-pressed="true"]');if(b)centreOn(b,false);},60);}
/* ---------- screen 3: set result ---------- */
function doneScreen(sc){
  var T=TP[sc.tp],qs=T.sets[sc.si],x=setStat(T,sc.si),pct=Math.round(x.ok/x.n*100),missed=[];
  qs.forEach(function(q,i){var v=ST.a[q.id];if(v!=null&&v!==q.k)missed.push(i);});
  var hasNext=sc.si<T.sets.length-1;
  var acts=[];
  if(missed.length)acts.push(h('button',{class:'btn',type:'button',onclick:function(){push({s:'learn',tp:sc.tp,si:sc.si,idx:missed[0]});}},'Review missed ('+missed.length+')'));
  acts.push(h('button',{class:'btn',type:'button',onclick:function(){qs.forEach(function(q){delete ST.a[q.id];});save();repl({s:'learn',tp:sc.tp,si:sc.si,idx:0});}},icon('redo'),'Retry set'));
  if(hasNext)acts.push(h('button',{class:'btn primary',type:'button',onclick:function(){repl({s:'learn',tp:sc.tp,si:sc.si+1,idx:firstIdx(T,sc.si+1)});}},'Next set',icon('right')));
  acts.push(h('button',{class:'btn ghost',type:'button',onclick:toDepth(0)},'All sets'));
  return{top:topbar([[T.name,toDepth(0)],['Set '+(sc.si+1)],['Result']]),
    main:h('main',{class:'wrap'},h('section',{class:'hero hero-folder'},h('div',{class:'card today fcard'},
      h('div',{class:'stack',style:'gap:10px'},
        h('span',{class:'eyebrow'},'Set '+(sc.si+1)+' result'),
        h('div',{class:'fbig'},h('b',null,x.ok+' / '+x.n),h('span',null,'correct')),
        h('div',{class:'meter',role:'progressbar','aria-valuemin':'0','aria-valuemax':'100','aria-valuenow':String(pct)},h('i',{style:'width:'+pct+'%'})),
        h('div',{class:'fcap'},x.a+' of '+x.n+' answered')),
      h('div',{class:'stats'},
        h('div',null,h('b',null,String(x.ok)),h('span',null,'correct')),
        h('div',null,h('b',null,String(x.a-x.ok)),h('span',null,'missed')),
        h('div',null,h('b',null,String(x.n-x.a)),h('span',null,'skipped'))))),
      h('div',{class:'rex-acts'},acts))};}
window.IQQBADM={open:open};
/* the folder may already be on screen: draw it again so the new button shows */

})();
