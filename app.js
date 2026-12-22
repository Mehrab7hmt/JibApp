    const SNAP_KEY = 'cutkif_snap_v3';
    const QUEUE_KEY = 'cutkif_queue_v3';
    const DLQ_KEY = 'cutkif_dlq_v3';
    const CFG_KEY = 'cutkif_cfg_v3';
    const PIN_HASH_KEY = 'cutkif_pin_hash_v3';
    const PRIV_KEY = 'cutkif_privacy_v3';
    const INV_CARD_KEY = 'cutkif_inv_card_v3';
    const PAGE_SIZE = 30;
    const REQUEST_TIMEOUT_MS = 25000;
    const EMBEDDED_ICON_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAmQUlEQVR42u19ebhdZ1nv732/bw17OkOSk6lpmxaalnQASrEVqFjuQ4GCoGhOKSJeRFG4TjxX4XoBT47yIFfFK1JFwD9EvRUSLIpQBKShdqClaUmHpGmTDkkznJxxnz2s8fu+9/6x1j45SVtyToamQNfz7Ofsvc/aa3jH3zt87wKe307rRifjICJCw8Ob+ceDZBuweTMcQPIcuBghYIR/LEVX5KQIrz5BBRIA8t0xWfGlG3b+RCfuVoyxAgBKVQAoAPaYR7HKh83UvD1773wAGQAgs71vVbFHlgHWzv2/9z0AWGuP+PyM583s4d3KnyilDh9NAbAZgAxKKQTVIapWK8mhySe2fIWofdpNkIj4v/V/7v6Du27b9a7pyc7ZrCtQXgUEAVQAAgEQgBVY6fJsxSmJCCIOxBqsPTAznHMAEYgUiAmsFCAoj9E7GgFSaD8xwVkHCCAkgANEpPgsDhAHIoZzpjivWIhzc3ct1haHmjskQZyFy/N5N2lhTA5nuhCbY3D5IM5at/aWSqP+9i+MvugARAh0/ObouDRgw4ZNavPmYfs7f7Ft+Btfu2/j5NgMfI9F+w46YHieD0ljCA5fF2sN9vySwPP4LqUEU0kFKiwaKx8l9UFMIGYADqAeUwjiDCAO4gCBK5lLxR9nCwYTQ5x9GrGjp4igyzK4PCuOX16PEwebJzBZF8akMjm2T1asOfvV55xbezeAP96wGbx5IWp+MhmwefOwExH9Kx++Y3h6YlYqFW2dc5pgIaaLXFJo5UPpsGCCCOAcXJYWJPJ9AARSqiRsIbVgKt8KxKWHeeTmeFG8KYlTCO9TCdnbt2C0gBQf+T+RQhPmNNkV2mAMiFShES6FNTHEFfsSAcxErEIztGa1S03nTADYtAEn5Az0cTkfIvnFP7ihsX79qy7s6yc6dKDNtVoNIinY5oW50TlYDIg9MJencQ5CDJumBVNYgbUGaa/0aQIQwERHUpRonsBSYWZ4Tt7nKFtYq5KZhJJwBHGFEIi1xV8RiDWHfyzzziE5xBUvawysyUFEMHmGOErwpg1X0plrB/mWmycMAGzc+Gw74fKiv/a12zC48mq57ld/Dnd/53t4dPcY2q0YuSF4urhxOFPQXTEEBOYAxAwiBfZCKKUgRNCewFeFFjshpDkDzhZEFQuxrnzvINYUhCzJL6wOM9dJeX1SMGrO3hf2v2CwKnxB+bkwUQ4CAbOC2BTOOTgnACyssYjjWXiBj7e84w245NIV+O73x1Gr2oISGwGMngYU9KqLz8JUM8dMy8OFL38xXnj+C9GJU5BH8LgUKFUQPFQWjVCBSoThBx48JWBdga6HWF5l9AUCJ4LMARNtwCaCyBjMJgYmExARbCIwuUVEFia1kDQr0FHOyEDIBJDUFVbGAlnKEAGMzWGdK9CRpHN+pmCcQZ7lcNbBJCmszeBpwOYWUZyh2k/4iQsvxuCZ52Ds8Un83WcfxIsuuwR9jcZJQbPHzYC9s7N4eRBgojmL++4dR3d8HJ4meD4DSgPEYO1BKQ/s+QgqHpgVQAQdMjwNeLqLIHDwvEF4ngdfB3ClwRfHyCxDXEl8ceimMRKTlD42h82iUhsAa3K4PC/QTImSnCvdj8lh8xw2T8CkQNqDswZiM4i1MNEMbJ4izy2MEbD2sXJ1H6766bNw6eVn4VC3jpu++jAef/AJ1Af7keUE5srpZQAA5GLBDPi+ggk0bJYi7Qo4ZLCnYNMMuaRgHcJRH4AC3kknBUDQlQrISwB3ACCG0h6UDsFKgxTDZ41AechcjswZWJOVpoRgs7ggfglnXWZh0uwIhEUAwAziYn9rclhxcLEFbAFT0yxHmsSwWYy+RoAXv3QFrnjFC/HSS9bACxv47gM57t22B2muMDg0AGMs0jhDEGannwEFQhHQPKRBWoE1F7HAnPM0gHNgzfNIIyCx0OSBPFU6xxzEXgk7CYHWUMSlbRcoVkWsAIBKR9xzzNaawnkz9yKNOZ/h0ggui5FnDjZLYYyFsEPfYD8uvbCBi9atxTlr6tADKzDLfei0fNzymEWap0hnBWFFww8DRMRgrSACZHnn9DKgv78fgAERAKULZFJGNPSU+I5gcwNS3jwJpcJk+MEcFCH2QKQgItBg+OzDOgufPcABOecgocLCKA3Y/MhAC1Q4aWdhTQ6TWWRphrTTgc0yBAHQ369w1tlLcNElK3DZRatx9sp+GOtjzyRj22MGYzMxfM8gWOKBwBBnkOVlgAeAFYGVD2u8068B1hgIHOYng0gVdn4+7qYShopxhbQfwZteGEpg7c0hmF4AwESocohAeZg1EawISACiHJkxMHkGG3dgjYXJMuRZjjw3IAgqgWDlUh/LLhjCqlUDWH3GAILKADJXQxx7uPUBh2/dbRFlGfxQUAmBgZoPqRCEATJAlhfoSkkGsQJiQCmARU4/A5iYnJUj8j3zAxzMIUAD6ACkjtSMAhXJvKi0ME0OBCKGKdF9YiOwAJLEyNMOxBi4PEOaZoiaTZg0AjMQhh6WD1WwcnkDq1YNYmhliL7qAJppFVNNxq79gtmWQZJaMLvCf3lArZFDKS5MnC5TUA6libMQMbBSaGYRpwg8zz+9DIjHm07WU8rMmB/REPE8qca8VAIdqRkAdFgpIk84EKsiPmCGIgWxOTppjDyLYNIIxuQwmYExDs5aaE1o1BRWnTuIwb7V6Buso1IbACgAKw8zLcahx4A4drA2B1MpuQzUKkU6xAlBe7b0LzzfPc0TsuK+nBw2nQSAVVVOEwNIRISIqHXRf3vfNqX1BcYepra4Iqyn3g0JQKShtDoyB4QyxFeqFDWCTSNYa5GZHNZkMLkpoKF10ErQqGkMrapi5fIaVizrx2CjjpQ0WpFG3GHEiUEzTmAlRhb5pYQT4M2Ll2UuGwGIwPNtmVjv+bAj77aAxU8NRp1z+rRpQFl8sQC+Y/L8OiY7L+KUI6T/sD+mo6SL4UxewEhjCjPlLIwVpJkFxKIaapx9ho+1Z/Rj+VADA311BH4AEY12i9CNBJN5iixL4WIFxYSBikZkc7gcEEtHXIq1DswEZoI4gJWAlYMIHb4sdSSlNXvzbkNAEBIx0D4fAoAdwyeWUT7uZBwgFCQH/imPm2/Vfv/rxE3lgGgQUQE/aU7cREyRsZWeebKAyyBZFy4xAGkkRsNYQn+d8KK1VVx8fh/OPGMI1bAKUox2kmNmpiC6SI4sL5JBmgHxAZMVSTtFGlUNZL5BGvuYR9oSFdNcCvqwmSFo4mJPe2S5g4lBpEHoAmJEJITJOnbp8hU3ldQ4LT5AIKDP0hnRtR9+4P0Th2ZuZK5e4JABIFuCcOlVjZzJ4GwCpgpsFovLU9Ja2FogswKRFOee1Y9XvmQpzl+3CksG6mDWyIxDu+MQdSy0InhBDrEapIAgFGRpgfmJBSoUmJggECjRqIYWJrdwhueIzfz0xTsGgVGmu51gLr9JRSBXRhpORAmBVRxnn13Vvf9uQGjzZrKnBwURCUZG+IujFz/0U//9m2+Om9kHSekNrMO+IphSpdWRsvrkYNII2iP4YQXNmTYUBFdcOojXvmoNXnLBEtRDoBUpHGgKMmOglcDThEwVqKjiW2RxIemeJ0UQmBNECMp3cAZwGUNI4JMGsT3GLczPUEsZOffqCT2mOQGJ8/xQeZV+uGT686bp/+7o564ywImXJU+8rjkywhgddQDwU792+8tbU8llMOnyoBq+IsvdfS6zu52kHhyLUiJBo/GiqDt72YvP67/i569ZRxe/oAoGIU5yWAdoJcisxv5mfc5+d7pFXsfBYSYyyGMF4iLZ1k2Aps3L9DMh7xQFGweHZpIji585YFJKENYyKDD6Gh5YOyAgoEIiToQYgq5SU+Mt7N+3b+/0gelPzTb3Xr/nlnclBfFPvDB/UgrLBRM2yg+6oPn+d9v9u397aPWZn0wNozMzW0oaHSGZB5t1RLmCYkEUAVleWIPZNEW3reekN00YrdSh6wogYCIFlxGEBJHJ0e6oZxRUpRzCWgYWhb6qJ1yxQpoEVVZK+1CakU3HrdmJ7qZH9z/2Z7f99eWPHG5GODldESeno2F0tGjTGBHesGGTKrxt0THx6pEtemRkixYAtz44fdaefbN/N7R81Z8niZU4Eyg/OIL4PZvgq8PwryygFd9rhvJcUb2kwv5XWUFRgWx6qJFBqHoetBI8XdAqQiB2IiROEVlWIK0C9lRVETNsnu5MW9Fo0p656vP/e+jXbvvryx8p7g10MltSCKdwGxkRHh0lBwCHDs38ghP10VolPD+Ou4itRuRCEAQuTyF5Ng+VCLppgLFWBUQFAbtRUaMRFszGOeKuAnPRGJFECpGzaBsLEymIKew4EZAZwUxbYKVABpASdQqRHzBX+oCAfIQ6B8JsF4CbnbY3teL27f/4W2um5jR8TtBO7qZPHfFHeHSU3KZNm9TVV1/zoTDwN8ZxTt1uxxLAmoSoV4L0ijqAGDNXFfO1RcWziA0frhYCUCAEmhHT4fIwEeATg+bikbJnQwBFIp7nxKZgsCZWHrEiOAeYPDlkkux+pZK7cti7ZzvxHf/8e2dMzjUfbBK1fjukJ0SnYjslDBARJiK3devOZeeee8bn+vpqP2uthTGmaGsgQMOCSeAEADFI6TkGFFJP8BQhKb6C5wMmKUILxUUniDgCM6C0IE1FQCLKd2IMQ4RUUQwi0gIo4yAujWDNAWvdf5rc3eWp9PYbPrJ819Fau+NC0OYNcJvpxCDmaWFAj/g7d+5ftmrVwA19fdXX5rlxIkLOCR8284SQMsTiwwlK2Ho4h8TsoMhBs4JxgKeBjAs05DGB2YktSrlCbClgn2vKo0QTPA2kHQOH7ECW5btsah/WpG+PbWeb7jw69uW/feX4MxF9lE6dtJ9yH1DmiGTnzv3L1q5ddkMQ+K/Nstz2kj1xlCPLTZExlSKRnTqFXDSyzALWFr0+pRakuY9OEqKTEZyIZBkkSiBM4FYCSjMPShemaLaZ5Z3cPp6L2eaDt9o0e2Qmjr//2f91xpM4KsMzMiK8Ywdo/XrI6GjR3YfTtNHJJD4ATE3tatTrZ20OguDqLMstFenOuS1Nc3Q76RyKUXCIxUc7YcD1Oh56NV1CK6q6TsbIRbEIIy+Ka5jpJC2T4xFm+Z6zsiNK7H2TZt9DH//l9VNPBwbmCL4RciKdbM9lBigicnGc/kkY+h98OuKDAJM7ZJlBluawVgqrA8KsrcJGXQAOzokULpTZYACZY7S6SW4tP56m9tupw12hZ7em6oHHhl/xivhofLlhcwGv12/fKKOjo6dVwp8VBvTsfqsVv69a9a93zrnyO3qGTBKiKEUcHy6ixy5Aq5sDJnNaa67XK+h0c6RWtnvkvqA4+fbufft2vfmqyyaPlu4LLwRt3wDZCAg9h6T7WWFAj/jtdvvCMKzczEzLjbGOiJ4xyDPGot1OimI7AOsERrRYYdRrITWbM+hG0TfSzH567+5Hbh0efv30Uwi+HbJx4w8fwU8qA0q7TwBUkmRfDkP/jWmaO2Y6ZoQ9M9OFyR2UIvi+56AUt1odjE9Mfmvs0OSn3nzNlTf1ksMi0qtd/tAT/KRDTgBot7u/aa2TNM1sluVyrFccp3JorCmzza5MT7Xsw7v2yTdv3jrxzzfe+jvAy7wCBRE2bdqk5CQthPiR20ZGhEWExsbaK9I0e8y5hTEgzTJJkkw6nVh2P3bAbLntAfnSv9165w2b//OS+YQ/1WmSHxnpj6LsAyJyTOKnaSZZlouIyMGxSbn5v75vbvrWPfKVr99157duffSsgqlbNH7MJF4fn/SPMBG5sbH2CqXoPceCeSJSLP0RwX3378Kje8ZcrVZXIuauJG8Nv/nKy/du2iRqeJjMiXQa/9g44R7y6XSSD9ZqwcezLH9G1ONE4HsanU6Ee7btwuR0S/r6+siY7K5u0hoefvNr927atEkNDw/bH0dLoo+D+ERE7sEHD9W15l/6QdIvIgg8jYmpFr53z05keS71eg25ycetxbsL4osaHqYfS+IDx1eQYQBYeUblaq35/Dw3eDrpFxH4noex8WncfueDsE7g+554nkeepz7+ljdcvl3kOIgvQiMiLMWLyhdv2LRJ/TD6j+PxAQ4AKr43rJTS1j415SAi8DwP4xMz2Pr9XWClwExOez4nSfI95Nnfl/ByMZlH6mnfKCCjT4mt52loL5v3o8aAnu1/8MEHz1KKryw7hvlo4mutMDvbxt3bdhVr75ggIuSMycB65E1vunxmMXZfRIiZiiDsxW8ZePcH33nF0IrlL02VXTeVdTyTu335ZPL92++87w4ierIHFEZPQQXrdGsAAcDq1We91Pe91Xlu5Oh8DzMjNxZbtz0MYyy0VhCIrdVqKkmirfsH+ds9SV4M4gLgfeyWO95+3trVvyENdekEO/9QJ0bUaSIxBv5AiqvOvmq3edMrvvDAlu1/PTr6gbEREX628/unmgHlKnj6yWKhtRzBAIFAs8K2B3aj3Unh+x5AQBj6FIZanPG+8OuXvSx/TxFDuIVIPhG5a/70+pVvf+s1f8bLKu84kCZ49NE9SJLYzSYJulEq7W5E1lga6B98YaPe9+Hzr1z/hsba6393lOi2ERnhUXruasJinbBs2LBB+b5+YRm1ytFOd+++MezdNw7f98CKUK0GUqsEDEg7qA58YzFoi4nkQ3+16ZyP/erbP3/2C9a8Y+vux+TurTtdQ3uyasUQrzxzKS89b4laef4KHjxjgJrTs27P9sft+MHJl1XCwRteff3/e9UojbqRkefuPAu9GIIQkdx55501gC8+Oo5gZiRJjl2PHYAqxxIEoQdPK6lVK2SN3H/fvXv3Hs24H2Tq5GUv8178lsv+KBgcvPor937PVoX49a9czwdtjL2tFsa7HRhnIcbBdz6qQY1nW5No75+xlUbjzGVDg5959af/+Y2j773uid71/9BqwMaNGwkAVqw4ewkzNeb32vQc76NPHESrk8DzdY/4UEyohgGUVt9417uuSsoUhiyE2e//m0+8qdnHw/+07W6nGPyal64nZoZkFpoJihkkBCSCvJWjM91GHhlUqxXl0tS6zK1fOlD/vR+JOKDHAOeyi7XWq/I8lx7+V8zoRgn27huDpxWC0EMYFAyohh6IAOtkaoHRNzGzu+L9n6gsXzH06zsnJ/3HDo7jrLNX0f7WJGocYGWljj72oUnBZRYSCbJ2jqybAMIg5aHa6OM0zSXN0mtf+5dfuIjKXtYf+kBscHDgCODTy/McHJtCmhqEFR+eVvAUo+pr0drjOJHYWbn3aMz+tKinCKyw/urzXpKK/ckn9hzE0qE67Uqa2JNEmMy6aCgPK8MqqsqHxIKsmaPZjOAohF+tI6zUUG1UydgcZGSZPxi8DgBGTnSuwHMhEKtWg3mtT0X6ODcGT+6bgB94CAIPvlaoBMVCK2IPgM7IxlMLOf6F2EwAMLhy6QUdk/WZKJN4BWhXaxJ1L0DT5Di30sCqSh/2tyIczKbRnO4izx0ajSqqIYNIoCs+MhOKAwPKvwwA/oh5UWioLAQteHc6Dsi7GA0QAJiZaV1ZtO8Uqy+0YjSbXXSiBGHoQStGGOgjm21hKUlmF8Ts7dggABDFcmac5nDOSjdNkXYTzHTbONBqYtvUJHbOTOPcJUtgOsWSqKGVDTQGNXS/D26EUDWNSqMBCT0KKuFKvP6TQRE4LjxdQUR2ES93PMWj41kjxkcZbIyNT4M1Iwg8MBXOUURAXAHIB8TC87xFIZDZqEW5UYijBBVbh1iByyxiZxBlCSZtE/3wce7QmWgPLEFuBT550CBkxiJQGs2shUpYKdou4nsXShwSCDaObFTvfe9vvlFr7xJmzp1zTxFWLuZ8MBElxiT/SkSPlvHRKWFAYRoGG/8F4P2FIyBYYzE924bvaWjFCLQqFzpUAK6AWIOQIljgcIsdmwsTFFH2pOtoRM2U+tq2WLziBEiAZDZGc2oGh3wPL79iCFetuwD7ZpqY7qRIkxy+K1Y92hlgoN6QKE/GcMvnk4I4tKDgr/uB+FcqleAzz9TYcfSWm+p7Jycn37xs2bIdi0mDLNoJW4u5NZHMhDTLYYyD7+tirZXWENIgFcIJoNiiFoD6wmBBd7J+Q2GC2s3kAduNW5SDkqlUJBKYaYvZyS4mJ6ZgYoO+ag37J9podXJcsnQF1i1dif7+OvxQlaMgUlpdrVNg6B4A+MNCiuVYxL/xxhuXMtNvExGyLM+zLLfHeOWe1i9g9t9dIsZTh4KiKFa9Fk5mQhSncHAIfA1fE0AKrBoQEVR8oapnpFoJanmeX7YQGDpaBku773/oAQLuqgw00DrUkmi8i5nJaczOTMOmDrUwKGbKOYfdU7MYizOsqHg4d2AQ64bOhImM9IcNENHU/k76zcVo+Zo1L1gmgrNdMflGE5H6Qa+Sjs5a03/KYejU1FTbGJP3nGyc5PA9jVroFwOPpBi8V9EWHhIIIEFQ4aBSHcLCKnAyIsJ7RkcThvqcUrBZnmL80LgkUQzkglAxwjBEoDU0GNNxhifaEWaMwfLQwxIfmGmOuxetPZcm2smXvvzzV94vIrTQxNyaNasbWisScbQIOrJfqdy2wFjnuBjgAKCvb/n9zslBz9PEgEuzHFwO4iPVAHEAoFiLS8qHYiUA4LO6tFT/YxJhtBiPRYGs+7c4jW7QtZBzk7s0zkUrhVoQgD2NOitAMqSJwaHZFLOWEInFLfc/YF9z0SVqZdj/yO0Hn/gzWnhrIokI+b66wvN0zVrraIFOwDlBGkXjp1wDbrrp5sQ5N9PjiHMGnmYQ+8WYAhQr4pkJgcdQiskYA4Au/dbWrf1ExUr7Y+A/AYDNwxdlzPUPmGZ0s+dXlDMGeZY58nyp+gGqngcoAUOQZikefXJCvn7Xffbic85RLx1acejR6fH33nHdNY/+4YjwAvNAjoikVqtevpCgsfQb4nmajDHjzWbn4YX+btEoqCQcE1H7uuuirQBejHLKHnOxmFkgAHnwVQaPBQIFEnCapqK0WveCJauuEJFvloy3x2SCCN1CNHbFJz79ziSK/qLeqA9XGzXKjUE3ihychc00cklBLiXTN0AXvPACVQsa99+0/4kPjl5x3s0LrT308k87duxbqpR62SJMSXEC5w7ceefOscUyYLEaQAUSct/tVcgOzwZ1EDA0O/gaUF7hEwprIlKpVHS9Wn1TKYmyQK4LRkb4zv/53v2XnnPpLyuiX9fW3dNfrdjawABTrcZLqw0+b0WdzzvzDFqxZODJgzOzf3799gffOPqS8/5jRBYs+XO0WLmycY3W6kVZdjjXtZAA1Tl37zvf+bquLO6ciwvENm8uluW3Wt17fN/vBr5XU8xFUYaKmrjvOVQCH9YVbfi9EZ5JkgKEax966LHrATzSK28e86Sjow4i9HmiBMBnr/7cpi91uvEr2LqXL/Er53lMXpLQ/gzetj3tiTu+fd0bHylzSouphhEAt2nTJhWG/nBp9mUhGtBrUOsJJRbZ6rMoBlx77bWWiHDHHbfs+JmfefNWEF7te4FT3FXFoFWGiJ7LEZWmCwDImNzV642hgX73G0T0/kWF7VSOMhkZoW/+2vA0gK+Wr6c1JeV5F5yXKYXBTk42X+N5+nXGWFmI8xUR0VpTluXdViu6Z76QnhIGFOMfRBFR1up0/iNE8OowVMVqx96QJetgjAEfMZ6spwWxaK3f8fDDj3+WiB5asBb0VH10VCBCIxtBwEb0Fl+MjIzwjgsvpPXbty86IVYyTLZsEV2rZb+rtfYW2uENwCnFyhhzzx13fGc7EeHaa6+1p4wB8zmcRPk3qqH9cK1aqzGziMsJiqAYYKVKRDR/UglRnhvXaNSX9fUN/snIyJZfAOAWXakiktEjfQidYPcDE5Htdrvv8f3wDXluFkr8HmxFt5t8dXh4OCuFc1EMWDQMvfbaa62I0He+863t1trv1ao+mEkEPjQLaoGAWRcTC48adsRM3Ol0XK0WvuVtv3j+r5bSqnBi23GXGXsE27dvfJ3W3ghAtFDT6JyI52mOovRQs9n54vFeCx/HRQMADw8PZ3Gc/a2zTrT2yNoETgS5OTxp++lAhIiQyY0sH+r/6Le/c/81RGQWmXc/KdumTZsUEdk9eyZWDwz0/Z3veyvLKh8tTBEhRIQ0Tf/jBS8448nFtNqcEAN6AiAi9P2Zya+A+LbBwQEyxjqBgpCe73yfekJmiqIEFd9bev66Vf+4+cZb30BEtmTCs9JaWLREDtt77nlo9fLljS/UasGVhd1nWuDvRSmmTjvudDr59QBk8+bje4TLcf2IiGTzZvBV55yTiNhP1avFjGhGBk85yDHoqLWiZrPtlg70L7lg/Zn/9OWbvntNyQQ6lS0kZR+pJiI7Pj6+as2aVV/wdHBlHKVWKeaF3z9EKUXW2RvPPntoq4jw8XZ304ncDAA88cQTwapVq//1wNjU6zpd64aWNJgWYAoLqCquf6DBOx55Ynq2nbznNa+6+F8K8yBqw4YiLXDyTM7hRuBDh6ZeSaQ+EQbh5Z1O1yrFqtFXKbr4RJ5Re8unfkiaOjBhMsvjqwcHB7ctEs2dFBNUasFmPuecc5Ig8D/UqFUiYo+cdQvyYmVKm9utrpz/wjOXBD598aZvb/3012/ZsWp4mCwRyYmuERMRKm09hofJPvTQROPgwen/AaGvBH54ebcbWeYiW9iajdFuxYjjDNa4p1wrUTH0rzkTOd/zSWl88kSJD5zUZardP+1E8vs2i63WWi3i9/A9LcpnevjRA5iYau5QRH819uS+L77rXT/X7BFyM8AbjrFScmRkhMtiCOGoIvn+/c3XaoWPhGF4ZZqmKDOdfLRWKlVMZ6k3QihdzK0WAbI0R6sVu8El/cxsvz89PXX16tWrp3GCKzdPBgMIAGZnZwfTXH3L1/6lSdx1C8yjAACUZmilhBTJgzuf5Ha7Az9U9/tB+Deer752xYvX7Xs6/H30rdBRtu/OOx/pW7166U8Syfu04jdWwoqKk9iVYQk9s2mc81VwzkFEYI1zYcWnvv7KTBRFb+3r67vlRKX/pDBgvhaMj0+/Ok5kc+CrZSVePSYTnBP09VUgAExu4Qfa7dz1JGbaMVerHhjYL0K3WCu3Rjm2RpNTB372Z1914OmO9e///p9nnHfemoZC5RLlh1fkBq+tVPT6wf46R1EM59yiBEOKhzfBWCue77uhoYbqdKL3Nxq1vzyeoOuUMWB+ULN7997rqrXGDZrZWWuI6JmhXc/h1eohfL83gb1s8t0/7nY/foA836N6vYo8t+h0o5iJJrTm7Z5mx1TMbw58BaWrpBRfRKQGPMV9jUYFNovgbAqlA4ei444W2rHATHBOkOcW1ZpvlyxpqCTJ/u/HP/6x39u4cSPRSZoldFJxd4leZNfusdHBgfqHxVpnnXtGdScCarUQQeih3Y5Rr4fF0zKshe976HYT7Ny1Vw4emnFOhKrVgINKgDAI4GsFTyswEQK/iD2yXOBEwVgrSgXOV0KKclIkpBQVT/PgcoRyOelX5IgaUDkh1CFKHIgdlgzUbH9/VaVp9p1Dh8beunbt2plCkU4OQjvpgU8vt7N378RH67Xqh/I8LzX/SCY451Crh6hVg+KBCigcYJnaBVFhgwmEsfFp7H58DFPNtvgeIwh953t6rgXSSTF1xdPMqsy+ggOAvGJutVJgcmA4KBYUE/QZShWDXql4BAVy45AbCydArVbB0sGKrVQClabZLbOzzbetWLFi7GR3WZ8SBvRg6sH9Ux8NwrDHhMOL+Qio18Ny5htBaYJSPE8aD4+g7jHCWMH4RBN7nxxDqxsBBNQqQfHEPeKyQ5vhKVV0Tc+jEakaAC6fY8Dgsk7B5aOvxNmifoEcA30hBgcbEgZalNJcED9/24oV9bGT4XRPOQOOZsL+/RMfrYTVDxljYIxxzMxaK/T1V+aWMD2Tbzj6c4FKBJ1ujKnpFmbbXcy2I+TGQqtCookI9UoATx0eRy9SPKGpyJorCBScM2BS8DwfldBDo+6jXq/C0yxEJEopzrLs681m81dKyT/pxD9lDDiaCRMTzV8Uh08GQWWpk9w463QQevA8NddfdDQyerq0jJQqoZjBTLDWIYpTtNoR2p0YaZoiK5bNloP9aO53xjooxWBm1KsBPM9HvRaiWg0Q+EXtwhjrlFKsFCPLso/t2rVr9KKLLspOFfFPKQOeyoSZq5zlP1+6tO/SOIkFAqlUfXZOjvfYc90XXD64xzqBtRbOCax1sNbBCaBLzdDlMwyUYjAV9t85QTFfSlwQ+MoY00yS/I8bjepfzIfYp4pGz1r2kYjs44cOrezT1T/t66v8ktYKvYF+C00BHyNFXjwoFPPLoUdi+qJBAIcfeVj81imlWGsFY8w9zWbn94eGBrfMF55TSZtnbWX5fEmanm6/o1YL/sj3vXOstbB2cQHSSboeBwC+77ExNsmy/PoH9zz+8cvXr586WUHWc4oBT0FIB2fW9vdXRojobWHoh3meiwjkVDOiWNcA5/sFGM0yc3un0/rjpUuXfmO+tj5bNDktsxXm3+Sh/ZNXB7XwD2u1yiu1ZqRp5oqHcJxcRvQIr7VWzIQ8N3tSYz91cN/e69etW5f2Fg/+2IxE6w3bAIAtW7aEU1Ptt6VpfreUW5pmdqEj0I4xKMqlaWaNsSIikmX5RJJkH3nyySfXzL+W00UHei4woucbduzYsfSss9a+z/P0u33fO7swEXkvBc2LPO6cjS+P0zXO3dhtx3+5fPngvfMI//wgwLJUOBeR3XffI2s6negjaZrvnCe5Pa1wx5L2NM3sYU3KH0/TdOOBAxMvm28Cnx8GuABG3H//nsEoSq9NkvS2HiOcmzNPJk0zmySHid7bpyB8+kSnE31kcnJyzVHH5+cpfYxtZGSE5xNq06ZNlamp2WviOPn7NM3G5Rm2NM3iJEm3tFqdd9933yNrjpL45wl/ohoBAHv27Dm31eq8O4riG7vdeE8UxfvjOLm904k+PDHRfPl7PvMZ73lTc4oYcTQx/+Ef/mX5V7+6ZeXrX/9bwdEw93nCn1r4qo7OXvTMzA8b4emHXTPmbuT5mdLPb8ez/X+YiQQkxbg6tAAAAABJRU5ErkJggg=='; // v58: لوگو بدون پس‌زمینه (روی هر تمی بدون مربع دیده می‌شود)

    const DEFAULT_EXPENSE_CATS = ['تجهیزات و کار', 'خوراک', 'رفت‌وآمد', 'دارو و درمان', 'خرید شخصی', 'قسط و قبض', 'سایر'];
    const DEFAULT_INCOME_CATS = ['درآمد پروژه', 'حقوق ماهانه', 'انعام', 'سود بانکی', 'هدیه / غیرِ درآمدی', 'بازپرداخت هزینه', 'درآمد متفرقه', 'سایر'];
    const CUSTOM_CATS_KEY = 'cutkif_custom_cats_v1';
    function getCustomCats() {
      try {
        const obj = JSON.parse(localStorage.getItem(CUSTOM_CATS_KEY) || '{}');
        return {
          expense: Array.isArray(obj.expense) ? obj.expense : [],
          income: Array.isArray(obj.income) ? obj.income : []
        };
      } catch (e) { return { expense: [], income: [] }; }
    }
    function saveCustomCats(obj) {
      try { localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(obj)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getExpenseCats() {
      const cust = getCustomCats().expense;
      return DEFAULT_EXPENSE_CATS.slice(0, -1).concat(cust.filter(c => !DEFAULT_EXPENSE_CATS.includes(c))).concat(['سایر']);
    }
    function getIncomeCats() {
      const cust = getCustomCats().income;
      return DEFAULT_INCOME_CATS.slice(0, -1).concat(cust.filter(c => !DEFAULT_INCOME_CATS.includes(c))).concat(['سایر']);
    }
    const EXPENSE_CATS = DEFAULT_EXPENSE_CATS;
    const INCOME_CATS = ['درآمد پروژه', 'حقوق ماهانه', 'سود بانکی', 'درآمد متفرقه', 'سایر'];
    const PERSIAN_MONTHS = {
      '01': 'فروردین', '02': 'اردیبهشت', '03': 'خرداد', '04': 'تیر',
      '05': 'مرداد', '06': 'شهریور', '07': 'مهر', '08': 'آبان',
      '09': 'آذر', '10': 'دی', '11': 'بهمن', '12': 'اسفند'
    };

    function defaultSnapshot() {
      return {
        clients: [],
        workItems: [],
        payments: [],
        accounts: [],
        transactions: [],
        presets: [
          { id: 'p1', label: 'ریلز ساده', amount: 1500000, type: 'ویدیو' },
          { id: 'p2', label: 'ادیت سنگین', amount: 2500000, type: 'ویدیو' },
          { id: 'p3', label: 'ساعت ضبط', amount: 500000, type: 'روز ضبط' },
          { id: 'p4', label: 'اجاره نور/صدا', amount: 1000000, type: 'اجاره تجهیزات' }
        ],
        fixedBills: [],
        clientProfiles: {}
      };
    }

    let config = { apiUrl: '', secretKey: '' };
    let serverSnapshot = defaultSnapshot();
    // آیا داده تراکنش‌ها واقعی است؟ (حالت محلی، کش قبلی سرور یا دریافت از سرور) — تا قبلش آشتی‌دادن اقساط/اشتراک‌ها اجرا نشود
    let __txDataReady = false;
    function isTxDataReady() { return __txDataReady || !(config.apiUrl && config.secretKey); }
    let offlineQueue = [];
    let deadLetterQueue = [];
    let state = defaultSnapshot();
    let syncPromise = Promise.resolve();
    let isSyncing = false;
    let isPrivacyOn = false;
    let activeClientId = '';
    let activeInvoiceClientId = '';
    let activeTxFilterType = '';
    let workLimit = PAGE_SIZE;
    let txLimit = PAGE_SIZE;
    let pinBuffer = '';
    let pinFails = 0;
    let pinLockUntil = 0;
    let bgHiddenAt = 0;
    let activeUndoOpId = null;
    let undoBarTimer = null;

    // ==================== ابزارک‌های پایه و الگوریتم دقیق تاریخ جلالی ====================
    function genId(prefix) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) return prefix + '_' + crypto.randomUUID();
      return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    }

    function normFa(s) {
      return String(s || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
        .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/\s+/g, ' ').trim();
    }

    function toEn(s) { return String(s == null ? '' : s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }
    function toFa(s) {
      const str = String(s === undefined || s === null ? '' : s);
      return str.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
    }

    function parseNum(val) {
      if (typeof val === 'number') return isNaN(val) ? 0 : val;
      const n = Number(normFa(val).replace(/[,،٬\s]/g, '').replace(/٫/g, '.'));
      return isNaN(n) ? 0 : n;
    }

    function formatCardInput(el) {
      const d = normFa(el.value).replace(/[^\d]/g, '').slice(0, 16);
      el.value = d.replace(/(.{4})(?=.)/g, '$1-');
    }

    function formatMoneyInput(el) {
      const digits = normFa(el.value).replace(/[^\d]/g, '');
      el.value = digits ? toFa(Number(digits).toLocaleString('en-US')) : '';
    }

    function setMoneyInput(id, num) {
      const n = Number(num) || 0;
      const el = document.getElementById(id);
      if (el) el.value = n > 0 ? toFa(n.toLocaleString('en-US')) : '';
    }

    function fmt(num) { return Math.abs(Number(num) || 0).toLocaleString('fa-IR'); }
    function fmtSigned(num) { const n = Number(num) || 0; const s = (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('fa-IR'); return n < 0 ? '\u2066' + s + '\u2069' : s; }
    function maskAmt(str) { return isPrivacyOn ? '••••••' : str; }
    function middleTruncate(str, maxLen) {
      const s = String(str || '');
      const m = Math.max(8, Number(maxLen) || 26);
      if (s.length <= m) return s;
      const keepEnd = Math.max(6, Math.floor((m - 1) * 0.42));
      const keepStart = Math.max(4, m - 1 - keepEnd);
      return s.slice(0, keepStart) + '…' + s.slice(s.length - keepEnd);
    }
    const LOCK_ICON_SVG = '<span class="jib-lock-ico" title="قفل‌شده" aria-label="قفل‌شده"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>';

    /**
     * تبدیل الگوریتمی دقیق میلادی به شمسی (مستقل از Intl مرورگر)
     */
    function gregorianToJalali(gy, gm, gd) {
      const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
      let jy = gy <= 1600 ? 0 : 979;
      gy -= gy <= 1600 ? 621 : 1600;
      const gy2 = gm > 2 ? gy + 1 : gy;
      let days = 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
      jy += 33 * Math.floor(days / 12053);
      days %= 12053;
      jy += 4 * Math.floor(days / 1461);
      days %= 1461;
      if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
      const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
      const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
      return jy + '/' + String(jm).padStart(2, '0') + '/' + String(jd).padStart(2, '0');
    }

    function jalaliFromOffset(dayOffset) {
      const dt = new Date();
      dt.setDate(dt.getDate() + (dayOffset || 0));
      return gregorianToJalali(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
    }

    function todayJalali() { return jalaliFromOffset(0); }

    function setRelativeDate(inputId, offsetDays) {
      document.getElementById(inputId).value = jalaliFromOffset(offsetDays);
    }

    const SHOW_GREG_KEY = 'jib_show_gregorian_v1';
    const GREG_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const GREG_MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const PERSIAN_WEEKDAYS_SUN0 = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
    const GREG_MONTH_MAP = {
      jan: 1, january: 1, 'ژانویه': 1, 'ژانويه': 1,
      feb: 2, february: 2, 'فوریه': 2, 'فوريه': 2,
      mar: 3, march: 3, 'مارس': 3,
      apr: 4, april: 4, 'آوریل': 4, 'آوريل': 4, 'اپریل': 4, 'اپريل': 4,
      may: 5, 'مه': 5, 'می': 5, 'مي': 5,
      jun: 6, june: 6, 'ژوئن': 6, 'جون': 6,
      jul: 7, july: 7, 'ژوئیه': 7, 'ژوئيه': 7, 'جولای': 7, 'جولاي': 7,
      aug: 8, august: 8, 'اوت': 8, 'آگوست': 8, 'اگوست': 8,
      sep: 9, sept: 9, september: 9, 'سپتامبر': 9,
      oct: 10, october: 10, 'اکتبر': 10,
      nov: 11, november: 11, 'نوامبر': 11,
      dec: 12, december: 12, 'دسامبر': 12
    };

    function isShowGregorianEnabled() {
      try { return localStorage.getItem(SHOW_GREG_KEY) !== '0'; } catch (e) { return true; }
    }
    function setShowGregorianEnabled(on) {
      try { localStorage.setItem(SHOW_GREG_KEY, on ? '1' : '0'); } catch (e) {}
      const sw = document.getElementById('swShowGregorian');
      if (sw) sw.classList.toggle('on', !!on);
    }
    function toggleShowGregorian() {
      const next = !isShowGregorianEnabled();
      setShowGregorianEnabled(next);
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderMiniCal === 'function') renderMiniCal();
      if (typeof renderDatePicker === 'function' && dpTargetId) renderDatePicker();
      showToast(next ? 'نمایش تاریخ میلادی فعال شد' : 'نمایش تاریخ میلادی غیرفعال شد');
    }
    function isGregorianLeap(gy) {
      return (gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0);
    }
    function gregorianMonthDays(gy, gm) {
      if (gm === 2) return isGregorianLeap(gy) ? 29 : 28;
      return (gm === 4 || gm === 6 || gm === 9 || gm === 11) ? 30 : 31;
    }
    function formatGregorianDayShort(gy, gm, gd) {
      return gd + ' ' + (GREG_MONTHS_SHORT[gm - 1] || '') + ' ' + gy;
    }
    function gregorianRangeLabelForJalaliMonth(jy, jm) {
      const [gy1, gm1] = jalaliToGregorian(jy, jm, 1);
      const [gy2, gm2] = jalaliToGregorian(jy, jm, jalaliMonthDays(jy, jm));
      const m1 = GREG_MONTHS_SHORT[gm1 - 1] || '';
      const m2 = GREG_MONTHS_SHORT[gm2 - 1] || '';
      if (gy1 === gy2 && gm1 === gm2) return m1 + ' ' + gy1;
      if (gy1 === gy2) return m1 + ' – ' + m2 + ' ' + gy1;
      return m1 + ' ' + gy1 + ' – ' + m2 + ' ' + gy2;
    }
    function jalaliWeekdayName(jy, jm, jd) {
      const [gy, gm, gd] = jalaliToGregorian(jy, jm, jd);
      return PERSIAN_WEEKDAYS_SUN0[new Date(gy, gm - 1, gd).getDay()] || '';
    }
    function parseGregorianToJalali(raw) {
      const s = normFa(String(raw || '')).trim().replace(/,/g, ' ').replace(/\s+/g, ' ');
      if (!s) return '';
      let gy = 0, gm = 0, gd = 0;
      // 1. YYYY-MM-DD or YYYY/MM/DD where year >= 1700
      let m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
      if (m) {
        gy = parseInt(m[1], 10); gm = parseInt(m[2], 10); gd = parseInt(m[3], 10);
        if (gy < 1700 || gy > 2200) return '';
      }
      // 2. DD/MM/YYYY or DD-MM-YYYY where year >= 1700
      if (!gy) {
        m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        if (m) {
          gd = parseInt(m[1], 10); gm = parseInt(m[2], 10); gy = parseInt(m[3], 10);
          if (gy < 1700 || gy > 2200) return '';
        }
      }
      // 3. Day + Month (+ optional Year), e.g. "20 Dec", "20 Dec 2026", "۲۰ دسامبر", "۲۹ فوریه ۲۰۲۴"
      if (!gy) {
        m = s.match(/^(\d{1,2})\s+([a-zA-Z؀-ۿ]+)(?:\s+(\d{4}))?$/);
        if (m) {
          const mk = GREG_MONTH_MAP[m[2].toLowerCase()];
          if (mk) {
            gd = parseInt(m[1], 10);
            gm = mk;
            gy = m[3] ? parseInt(m[3], 10) : new Date().getFullYear();
          }
        }
      }
      // 4. Month + Day (+ optional Year), e.g. "Dec 20", "Dec 20 2026"
      if (!gy) {
        m = s.match(/^([a-zA-Z؀-ۿ]+)\s+(\d{1,2})(?:\s+(\d{4}))?$/);
        if (m) {
          const mk = GREG_MONTH_MAP[m[1].toLowerCase()];
          if (mk) {
            gm = mk;
            gd = parseInt(m[2], 10);
            gy = m[3] ? parseInt(m[3], 10) : new Date().getFullYear();
          }
        }
      }
      if (!gy || gm < 1 || gm > 12 || gd < 1) return '';
      if (gd > gregorianMonthDays(gy, gm)) return '';
      return gregorianToJalali(gy, gm, gd);
    }

    function normalizeDateStr(str, strict) {
      const gConv = parseGregorianToJalali(str);
      if (gConv) return gConv;
      const s = normFa(str);
      const m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
      if (!m) return '';
      const mo = parseInt(m[2], 10);
      let dy = parseInt(m[3], 10);
      if (!(mo >= 1 && mo <= 12) || !(dy >= 1)) return '';
      const ml = jalaliMonthDays(parseInt(m[1], 10), mo);
      if (dy > ml) { if (strict) return ''; dy = ml; }
      return m[1] + '/' + String(mo).padStart(2, '0') + '/' + String(dy).padStart(2, '0');
    }

    const __jalDayCache = Object.create(null);
    function jalaliToApproxDays(str) {
      const _k = String(str || '');
      if (Object.prototype.hasOwnProperty.call(__jalDayCache, _k)) return __jalDayCache[_k];
      const n = normalizeDateStr(str);
      if (!n) return 0;
      const p = n.split('/').map(Number);
      const __res = p[0] * 365 + (p[1] <= 6 ? (p[1] - 1) * 31 : 186 + (p[1] - 7) * 30) + p[2]; __jalDayCache[_k] = __res; return __res;
    }

    function monthKeyFromDate(d) {
      const n = normalizeDateStr(d);
      return n ? n.slice(0, 7) : '';
    }

    function prevMonthKey(ym) {
      if (!ym) return '';
      const p = ym.split('/');
      let y = Number(p[0]), m = Number(p[1]) - 1;
      if (m < 1) { m = 12; y -= 1; }
      return y + '/' + String(m).padStart(2, '0');
    }

    function formatMonthLabel(ym) {
      if (!ym) return 'همه ماه‌ها';
      const p = ym.split('/');
      return (PERSIAN_MONTHS[p[1]] || p[1]) + ' ' + toFa(p[0]);
    }

    function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function escJsAttr(s) { return escapeHtml(String(s || '')).replace(/'/g, "\\'"); }
    // v63: کش حافظه برای خواندن‌های پرتکرار localStorage (کاهش >۹۵٪ از JSON.parse در هر رندر)
    const __lsArrCache = Object.create(null);
    function __cloneArrItems(arr) {
      return arr.map(x => (x && typeof x === 'object' && !Array.isArray(x)) ? Object.assign({}, x) : x);
    }
    function lsGetArrayCached(key) {
      if (Object.prototype.hasOwnProperty.call(__lsArrCache, key)) return __cloneArrItems(__lsArrCache[key]);
      try {
        const a = JSON.parse(localStorage.getItem(key) || '[]');
        __lsArrCache[key] = Array.isArray(a) ? a : [];
      } catch (e) { __lsArrCache[key] = []; }
      return __cloneArrItems(__lsArrCache[key]);
    }
    let __lsVer = 0;
    function lsSetArrayCached(key, arr) {
      const clean = Array.isArray(arr) ? arr : [];
      __lsArrCache[key] = clean;
      __lsVer++;
      try { localStorage.setItem(key, JSON.stringify(clean)); } catch (e) {}
    }
    function invalidateAllLsCaches() {
      for (const k in __lsArrCache) delete __lsArrCache[k];
      __lsVer++;
    }

    function showHelpTip(msg) { showToast(msg); }
    // ==================== v61: قواعد مرکزی وضعیت کار (به‌جای هاردکد «ضبط شده / در حال ادیت») ====================
    // «باز» = هر وضعیتی جز انجام/تحویل/لغو؛ پس وضعیت‌های تازه (مثلاً «در انتظار»، «در حال انجام») هم درست شمرده می‌شوند.
    const WORK_DONE_STATUSES = ['تحویل شده', 'انجام شده'];
    function isWorkDone(w) { return !!w && WORK_DONE_STATUSES.indexOf(w.status) >= 0; }
    function isWorkCanceled(w) { return !!w && w.status === 'لغو شده'; }
    function isWorkOpen(w) { return !!w && !isWorkDone(w) && !isWorkCanceled(w); }
    // آماده تحویل یک‌جا: باز و از مرحله خام («ضبط شده») گذشته
    function isWorkReadyToDeliver(w) { return isWorkOpen(w) && w.status !== 'ضبط شده' && w.status !== 'در انتظار'; }
    // واحد قابل‌شمارش (پکیج ماهانه، تحویلی‌ها، فاکتور): هر کار تحویلی؛ نه روز ضبط، اجاره، جلسه، تسویه یا قرارداد ماهانه
    const NON_UNIT_WORK_TYPES = ['روز ضبط', 'اجاره تجهیزات', 'تسویه', 'قرارداد ماهانه', 'جلسه'];
    function isWorkUnit(w) { return !!w && NON_UNIT_WORK_TYPES.indexOf(w.type) < 0; }
    // اسم واحد: اگر همه واحدها ویدیو باشند «ویدیو»، وگرنه اسم عمومی کار در مدل فعلی
    function workUnitWord(list) {
      const u = (list || []).filter(isWorkUnit);
      return (u.length && u.every(w => w.type === 'ویدیو')) ? 'ویدیو' : L('item');
    }
    // جمع فارسی «…های» (ویدیوهای، کارهای، جلسه‌های)
    function faPluralHa(word) { word = String(word || ''); return word + (/ه$/.test(word) ? '‌های' : 'های'); }
    function openBankCardSheet(cardId) {
      const a = state.accounts.find(x => x.id === cardId);
      if (!a) return;
      const idJs = escapeHtml(a.id).replace(/'/g, "\\'");
      const digits = cardDigits(a.cardNumber);
      const bal = a.currentBalance || 0;
      const lk = getLockedForCard(a.name);
      const freeBal = Math.max(0, bal - lk);
      const holder = getEffectiveCardHolder(a.name);
      document.getElementById('bcdTitle').textContent = a.name;
      document.getElementById('bcdSummary').innerHTML =
        '<div class="bcd-hero">' +
          '<div class="bcd-bal' + (bal < 0 ? ' neg' : '') + '">' + maskAmt(fmtSigned(bal)) + ' <span style="font-size:12px;color:var(--muted);">تومان</span></div>' +
          (lk > 0 ? '<div class="row-sub" style="margin-top:4px;">قفل‌شده: ' + maskAmt(fmt(lk)) + ' ت • آزاد: ' + maskAmt(fmt(freeBal)) + ' ت</div>' : '') +
          (holder ? '<div class="row-sub" style="margin-top:3px;">به نام: ' + escapeHtml(holder) + '</div>' : '') +
          (digits.length >= 4 ? '<div class="row-sub" style="margin-top:4px;direction:ltr;text-align:right;font-variant-numeric:tabular-nums;">' + (isPrivacyOn ? ('•••• ' + digits.slice(-4)) : digits.replace(/(\d{4})(?=\d)/g, '$1 ')) + '</div>' : '') +
        '</div>';
      document.getElementById('bcdActions').innerHTML =
        '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'bankCardDetailSheet\'); quickCardTxById(\'' + idJs + '\')">+ ثبت تراکنش</button>' +
        '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'bankCardDetailSheet\'); quickCardTransferById(\'' + idJs + '\')">⇄ انتقال داخلی</button>' +
        (digits.length >= 4 ? '<button type="button" class="btn btn-soft btn-sm" onclick="copyText(\'' + digits + '\', \'شماره کارت کپی شد\')">کپی شماره</button>' : '') +
        '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'bankCardDetailSheet\'); openEditAccountById(\'' + idJs + '\')">ویرایش</button>';
      const txs = (state.transactions || []).filter(t => t.fromAccount === a.name || t.toAccount === a.name)
        .sort((x, y) => String(y.date || '').localeCompare(String(x.date || ''))).slice(0, 25);
      document.getElementById('bcdTxList').innerHTML = txs.length
        ? '<div class="tx-group-box">' + txs.map(t => {
            const isIn = (t.type === 'درآمد') || (t.type === 'انتقال' && t.toAccount === a.name);
            const col = t.type === 'انتقال' ? 'var(--primary)' : (isIn ? 'var(--success)' : 'var(--danger)');
            const sign = isIn ? '+' : '−';
            const tidJs = escapeHtml(t.id).replace(/'/g, "\\'");
            return '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'bankCardDetailSheet\'); openEditTx(\'' + tidJs + '\')">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title">' + escapeHtml(t.notes || t.category || t.type) + '</div>' +
                  '<div class="fintech-item-sub">' + toFa(t.date || '') + (t.category ? (' • ' + escapeHtml(t.category)) : '') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + col + ';">' + sign + maskAmt(fmt(t.amount)) + '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>'
        : '<div class="empty-state" style="padding:16px;">هنوز تراکنشی برای این کارت ثبت نشده است.</div>';
      openSheet('bankCardDetailSheet');
    }
    function quickCardTxById(id) {
      const a = state.accounts.find(x => x.id === id);
      openActionForm('tx');
      if (a) {
        const sel = document.getElementById('txAccount');
        if (sel) sel.value = a.name;
      }
    }
    function showToast(msg) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window._tTimer);
      window._tTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }
    window.__lastVoiceUndoFn = null;
    function triggerVoiceUndo() {
      const fn = window.__lastVoiceUndoFn;
      window.__lastVoiceUndoFn = null;
      const el = document.getElementById('toast');
      if (el) el.classList.remove('show');
      if (typeof fn === 'function') fn();
    }
    function _revertEnqueuedTx(txId) {
      const wasQueued = offlineQueue.some(op => op.payload && op.payload.id === txId);
      if (wasQueued) {
        offlineQueue = offlineQueue.filter(op => !(op.payload && op.payload.id === txId));
      } else if (config.apiUrl && config.secretKey) {
        enqueueOp('deleteTransaction', { id: txId }, '');
        return;
      }
      if (serverSnapshot && Array.isArray(serverSnapshot.transactions)) {
        serverSnapshot.transactions = serverSnapshot.transactions.filter(t => t.id !== txId);
      }
      rebuildState(); saveStorage(); renderAll();
    }
    function _revertEnqueuedPayment(payId) {
      const wasQueued = offlineQueue.some(op => op.payload && op.payload.id === payId);
      if (wasQueued) {
        offlineQueue = offlineQueue.filter(op => !(op.payload && op.payload.id === payId));
      } else if (config.apiUrl && config.secretKey) {
        enqueueOp('deletePayment', { id: payId }, '');
        return;
      }
      if (serverSnapshot) {
        if (Array.isArray(serverSnapshot.payments)) {
          serverSnapshot.payments = serverSnapshot.payments.filter(x => x.id !== payId);
        }
        if (Array.isArray(serverSnapshot.transactions)) {
          serverSnapshot.transactions = serverSnapshot.transactions.filter(t => t.refId !== payId);
        }
      }
      rebuildState(); saveStorage(); renderAll();
      if (activeClientId && document.getElementById('clientDetailSheet') && document.getElementById('clientDetailSheet').classList.contains('open')) {
        renderClientDetail();
      }
    }
    function showUndoToast(msg, undoFn) {
      const el = document.getElementById('toast');
      if (!el) return;
      window.__lastVoiceUndoFn = undoFn;
      el.innerHTML = '<span>' + escapeHtml(msg) + '</span><button type="button" class="toast-undo-btn" onclick="triggerVoiceUndo()">بازگشت</button>';
      el.classList.add('show');
      clearTimeout(window._tTimer);
      window._tTimer = setTimeout(() => {
        el.classList.remove('show');
        window.__lastVoiceUndoFn = null;
      }, 5200);
    }
    function showUndo(msg, undoFn) { return showUndoToast(msg, undoFn); }
    function closeInfoTip() { const p = document.getElementById('jibInfoTipPop'); if (p) p.remove(); }
    function toggleInfoTip(btn, text) {
      const existing = document.getElementById('jibInfoTipPop');
      if (existing) {
        const same = existing._anchor === btn;
        existing.remove();
        if (same) return;
      }
      if (!btn || !text) return;
      const pop = document.createElement('div');
      pop.id = 'jibInfoTipPop';
      pop.className = 'info-tip-pop';
      pop._anchor = btn;
      pop.textContent = text;
      document.body.appendChild(pop);
      const r = btn.getBoundingClientRect();
      const pw = Math.min(270, window.innerWidth - 28);
      pop.style.width = pw + 'px';
      let left = r.left + r.width / 2 - pw / 2;
      left = Math.max(14, Math.min(window.innerWidth - pw - 14, left));
      const top = Math.min(window.innerHeight - 90, r.bottom + 8);
      pop.style.left = Math.round(left) + 'px';
      pop.style.top = Math.round(top) + 'px';
      setTimeout(() => {
        const onDoc = (ev) => {
          if (!pop.contains(ev.target) && ev.target !== btn && !btn.contains(ev.target)) {
            pop.remove();
            document.removeEventListener('pointerdown', onDoc, true);
          }
        };
        document.addEventListener('pointerdown', onDoc, true);
      }, 10);
    }


    function detectIranBankKey(name, cardNum) {
      const n = normFa(name || '');
      const bin = toEn(cardNum || '').replace(/\D/g, '').slice(0, 6);
      if (n.includes('بلو') || /\bblu\b/i.test(name || '') || bin === '621986') return 'blu';
      if (n.includes('مهر') || bin === '606373') return 'mehr';
      if (n.includes('مسکن') || bin === '628023') return 'maskan';
      if (n.includes('رفاه') || bin === '589463') return 'refah';
      if (n.includes('ملت') || bin === '610433') return 'mellat';
      if (n.includes('ملی') || bin === '603799') return 'melli';
      if (n.includes('صادرات') || bin === '603769') return 'saderat';
      if (n.includes('سامان')) return 'saman';
      if (n.includes('پاسارگاد') || bin === '502229') return 'pasargad';
      if (n.includes('پارسیان') || bin === '622106') return 'parsian';
      if (n.includes('کشاورزی') || bin === '603770') return 'keshavarzi';
      if (n.includes('تجارت') || bin === '627353' || bin === '585983') return 'tejarat';
      if (n.includes('سپه') || bin === '589210') return 'sepah';
      if (n.includes('اقتصاد') || bin === '627412') return 'enbank';
      if (n.includes('ایران‌زمین') || n.includes('ایران زمین') || bin === '505785') return 'iranzamin';
      if (n.includes('آینده') || bin === '636214') return 'ayandeh';
      if (n.includes('شهر') || bin === '504706' || bin === '502806') return 'shahr';
      if (n.includes('سینا') || bin === '639346') return 'sina';
      if (n.includes('گردشگری') || bin === '505416') return 'gardeshgari';
      if (n.includes('رسالت') || bin === '504172') return 'resalat';
      if (n.includes('کارآفرین') || n.includes('کارافرین') || bin === '627488') return 'karafarin';
      if (n.includes('بانک دی') || n === 'دی' || bin === '502938') return 'dey';
      if (n.includes('پست بانک') || n.includes('پست‌بانک') || bin === '627760') return 'post';
      return 'other';
    }

    const IRAN_BANK_TITLES = {
      blu: 'بلوبانک', mehr: 'بانک مهر ایران', maskan: 'بانک مسکن', refah: 'بانک رفاه',
      mellat: 'بانک ملت', melli: 'بانک ملی ایران', saderat: 'بانک صادرات', saman: 'بانک سامان',
      pasargad: 'بانک پاسارگاد', parsian: 'بانک پارسیان', keshavarzi: 'بانک کشاورزی',
      tejarat: 'بانک تجارت', sepah: 'بانک سپه', enbank: 'بانک اقتصاد نوین',
      iranzamin: 'بانک ایران‌زمین', ayandeh: 'بانک آینده', shahr: 'بانک شهر',
      sina: 'بانک سینا', gardeshgari: 'بانک گردشگری', resalat: 'بانک رسالت',
      karafarin: 'بانک کارآفرین', dey: 'بانک دی', post: 'پست بانک ایران'
    };

    function bankBadgeSvg(name, cardNum) {
      const k = detectIranBankKey(name, cardNum);
      const svgs = (typeof window !== 'undefined' && window.JIB_OFFICIAL_BANK_SVGS) ? window.JIB_OFFICIAL_BANK_SVGS : null;
      if (svgs && svgs[k]) {
        const title = IRAN_BANK_TITLES[k] || name || 'کارت بانکی';
        return '<span class="bank-badge official" data-bank="' + k + '" title="' + escapeHtml(title) + '">' + svgs[k] + '</span>';
      }
      return '<span class="bank-badge" title="' + escapeHtml(name || 'کارت بانکی') + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/></svg></span>';
    }
    function bankWatermarkSvg(name, cardNum) {
      const k = detectIranBankKey(name, cardNum);
      const svgs = (typeof window !== 'undefined' && window.JIB_OFFICIAL_BANK_SVGS) ? window.JIB_OFFICIAL_BANK_SVGS : null;
      if (svgs && svgs[k]) {
        return '<div class="bank-wm official" data-bank="' + k + '" aria-hidden="true">' + svgs[k] + '</div>';
      }
      return '<div class="bank-wm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5" width="19" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><line x1="2.5" y1="10" x2="21.5" y2="10" stroke="currentColor" stroke-width="1.8"/></svg></div>';
    }
    function getCardColorsMap() {
      try {
        const o = JSON.parse(localStorage.getItem(CARD_COLORS_KEY) || '{}');
        return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
      } catch (e) { return {}; }
    }
    function setCardCustomColor(name, hex) {
      if (!name) return;
      const m = getCardColorsMap();
      const clean = /^#[0-9a-fA-F]{6}$/.test(String(hex || '').trim()) ? String(hex).trim() : '';
      if (clean) m[name] = clean;
      else delete m[name];
      try { localStorage.setItem(CARD_COLORS_KEY, JSON.stringify(m)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function isLightHexColor(hex) {
      const h = String(hex || '').replace('#', '');
      if (h.length !== 6) return false;
      const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return lum > 0.62;
    }
    function selectAccountColor(hex) {
      const inp = document.getElementById('accColor');
      if (inp) inp.value = hex || '';
      document.querySelectorAll('#accColorSwatches .cc-swatch').forEach(btn => {
        btn.classList.toggle('active', (btn.getAttribute('data-color') || '') === (hex || ''));
      });
    }
    const BANK_THEME_CLASS_MAP = {
      blu: 'bank-blu', mehr: 'bank-mehr', maskan: 'bank-maskan', mellat: 'bank-mellat',
      melli: 'bank-melli', saderat: 'bank-saderat', saman: 'bank-saman', pasargad: 'bank-pasargad',
      parsian: 'bank-parsian', keshavarzi: 'bank-keshavarzi', tejarat: 'bank-tejarat',
      refah: 'bank-refah', sepah: 'bank-sepah', enbank: 'bank-enbank', iranzamin: 'bank-iranzamin'
    };
    function cardThemeClass(name, cardNum) {
      const k = detectIranBankKey(String(name || ''), cardNum);
      return BANK_THEME_CLASS_MAP[k] || 'bank-neutral';
    }

    // ==================== هش امن PIN و قفل پس از ۳۰ ثانیه ====================
    async function hashPin(pin) {
      const str = 'cutkif_salt_v3_' + pin;
      if (typeof crypto !== 'undefined' && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0).toString(16);
    }

    function openPinLockIfEnabled() {
      try {
        if (localStorage.getItem(PIN_HASH_KEY)) {
          pinBuffer = '';
          updatePinDots();
          document.getElementById('pinHint').textContent = 'رمز ۴ رقمی را وارد کن';
          document.getElementById('pinOverlay').classList.add('open');
        }
      } catch (e) {}
    }

    function updatePinDots() {
      document.querySelectorAll('#pinDots .pin-dot').forEach((d, idx) => d.classList.toggle('filled', idx < pinBuffer.length));
    }

    function pinTap(e, digit) { if (e) e.preventDefault(); pinPress(digit); }
    function pinClearTap(e) { if (e) e.preventDefault(); pinClear(); }
    function pinBackTap(e) { if (e) e.preventDefault(); pinBack(); }
    async function pinPress(digit) {
      if (Date.now() < pinLockUntil) {
        const rem = Math.ceil((pinLockUntil - Date.now()) / 1000);
        document.getElementById('pinHint').textContent = 'تلاش بیش از حد؛ ' + toFa(rem) + ' ثانیه صبر کن';
        return;
      }
      if (pinBuffer.length >= 4) return;
      pinBuffer += digit;
      updatePinDots();
      if (pinBuffer.length === 4) {
        const savedHash = localStorage.getItem(PIN_HASH_KEY) || '';
        const enteredHash = await hashPin(pinBuffer);
        if (enteredHash === savedHash) {
          pinFails = 0;
          pinBuffer = '';
          const ov = document.getElementById('pinOverlay');
          ov.classList.add('unlocking');
          setTimeout(() => {
            ov.classList.remove('open', 'unlocking');
            updatePinDots();
          }, 180);
        } else {
          pinFails++;
          const dots = document.getElementById('pinDots');
          dots.classList.remove('shake');
          void dots.offsetWidth;
          dots.classList.add('shake');
          if (pinFails >= 5) {
            pinLockUntil = Date.now() + 30000;
            pinFails = 0;
            document.getElementById('pinHint').textContent = '۵ تلاش ناموفق؛ ۳۰ ثانیه قفل شد';
          } else {
            document.getElementById('pinHint').textContent = 'رمز اشتباه است (' + toFa(5 - pinFails) + ' تلاش باقی‌مانده)';
          }
          setTimeout(() => {
            dots.classList.remove('shake');
            pinBuffer = '';
            updatePinDots();
          }, 360);
        }
      }
    }
    function pinClear() { pinBuffer = ''; updatePinDots(); }
    function pinBack() { pinBuffer = pinBuffer.slice(0, -1); updatePinDots(); }

    // ==================== اعتبارسنجی State و بازسازی قطعی از روی صف ====================
    function normalizeState(raw) {
      const def = defaultSnapshot();
      const s = (raw && typeof raw === 'object') ? raw : def;
      return {
        clients: Array.isArray(s.clients) ? s.clients.map(c => ({
          id: String(c.id || genId('cl')), name: normFa(c.name),
          deliveredCount: Number(c.deliveredCount) || 0, pendingCount: Number(c.pendingCount) || 0,
          billedTotal: Number(c.billedTotal) || 0, pendingTotal: Number(c.pendingTotal) || 0,
          paidTotal: Number(c.paidTotal) || 0, balance: Number(c.balance) || 0, status: String(c.status || 'تسویه')
        })).filter(c => c.name) : [],
        workItems: Array.isArray(s.workItems) ? s.workItems.map(w => ({
          id: String(w.id || genId('wk')), date: String(w.date || ''), client: normFa(w.client),
          type: String(w.type || 'ویدیو'), title: String(w.title || ''), qty: Number(w.qty) || 1,
          status: String(w.status || 'ضبط شده'), amount: Number(w.amount) || 0,
          notes: String(w.notes || ''), dueDate: String(w.dueDate || '')
        })) : [],
        payments: Array.isArray(s.payments) ? s.payments.map(p => ({
          id: String(p.id || genId('py')), date: String(p.date || ''), client: normFa(p.client),
          amount: Number(p.amount) || 0, method: String(p.method || ''), notes: String(p.notes || ''),
          toAccount: normFa(p.toAccount)
        })) : [],
        accounts: Array.isArray(s.accounts) ? s.accounts.map(a => ({
          id: String(a.id || genId('ac')), name: normFa(a.name), type: String(a.type || 'کارت بانکی'),
          initialBalance: Number(a.initialBalance) || 0, totalIn: Number(a.totalIn) || 0,
          totalOut: Number(a.totalOut) || 0, currentBalance: Number(a.currentBalance) || 0,
          notes: String(a.notes || ''), cardNumber: String(a.cardNumber || ''), archived: !!a.archived
        })).filter(a => a.name) : def.accounts,
        transactions: Array.isArray(s.transactions) ? s.transactions.map(t => ({
          id: String(t.id || genId('tx')), date: String(t.date || ''), type: String(t.type || 'هزینه'),
          category: String(t.category || 'سایر'), fromAccount: normFa(t.fromAccount),
          toAccount: normFa(t.toAccount), client: normFa(t.client), amount: Number(t.amount) || 0,
          notes: String(t.notes || ''), refId: String(t.refId || ''), excludeFromIncome: !!t.excludeFromIncome
        })) : [],
        presets: Array.isArray(s.presets) ? s.presets : def.presets,
        fixedBills: Array.isArray(s.fixedBills) ? s.fixedBills : [],
        clientProfiles: (s.clientProfiles && typeof s.clientProfiles === 'object') ? s.clientProfiles : {}
      };
    }

    /**
     * تابع خالص اعمال یک عملیات روی کپی state (بدون هیچ تداخل یا Race Condition)
     */
    function applyOp(s, op) {
      const a = op.action, p = op.payload || {};
      if (a === 'addClient') {
        const nm = normFa(p.name);
        if (nm && !s.clients.some(c => c.name === nm)) {
          s.clients.push({ id: p.id || genId('cl'), name: nm, deliveredCount: 0, pendingCount: 0, billedTotal: 0, pendingTotal: 0, paidTotal: 0, balance: 0, status: 'تسویه' });
        }
      } else if (a === 'renameClient') {
        const c = s.clients.find(x => x.id === p.id);
        if (c) {
          const old = c.name, nw = normFa(p.newName);
          c.name = nw;
          s.workItems.forEach(w => { if (w.client === old) w.client = nw; });
          s.payments.forEach(x => { if (x.client === old) x.client = nw; });
          s.transactions.forEach(t => { if (t.client === old) t.client = nw; });
          if (s.clientProfiles[old]) { s.clientProfiles[nw] = s.clientProfiles[old]; delete s.clientProfiles[old]; }
        }
      } else if (a === 'deleteClient') {
        s.clients = s.clients.filter(x => x.id !== p.id);
      } else if (a === 'saveClientProfile') {
        const cn = normFa(p.clientName);
        s.clientProfiles[cn] = {
          defaultVideoRate: Number(p.defaultVideoRate) || 0,
          defaultShootHourRate: Number(p.defaultShootHourRate) || 0,
          defaultVideoCount: Number(p.defaultVideoCount) || 4,
          defaultVideoPrefix: normFa(p.defaultVideoPrefix) || 'ریلز',
          monthlyPackageQuota: Number(p.monthlyPackageQuota) || 0,
          workModel: p.workModel || (typeof getClientWorkModelsMap === 'function' ? getClientWorkModelsMap()[cn] : '') || 'content'
        };
      } else if (a === 'addAccount') {
        if (!s.accounts.some(x => x.name === normFa(p.name))) {
          s.accounts.push({ id: p.id || genId('ac'), name: normFa(p.name), type: p.type || 'کارت بانکی', initialBalance: Number(p.initialBalance) || 0, totalIn: 0, totalOut: 0, currentBalance: Number(p.initialBalance) || 0, notes: p.notes || '', cardNumber: p.cardNumber || '', archived: false });
        }
      } else if (a === 'updateAccount') {
        const acc = s.accounts.find(x => x.id === p.id);
        if (acc) {
          const old = acc.name, nw = normFa(p.name);
          Object.assign(acc, { name: nw, type: p.type, initialBalance: Number(p.initialBalance) || 0, notes: p.notes || '', cardNumber: p.cardNumber || '' });
          if (old !== nw) {
            s.transactions.forEach(t => { if (t.fromAccount === old) t.fromAccount = nw; if (t.toAccount === old) t.toAccount = nw; });
            s.payments.forEach(py => { if (py.toAccount === old) py.toAccount = nw; });
          }
        }
      } else if (a === 'archiveAccount') {
        const acc = s.accounts.find(x => x.id === p.id);
        if (acc) acc.archived = !!p.archived;
      } else if (a === 'deleteAccount') {
        s.accounts = s.accounts.filter(x => x.id !== p.id);
      } else if (a === 'addWorkItem') {
        s.workItems.unshift({ id: p.id, date: p.date, client: normFa(p.client), type: p.type, title: p.title, qty: Number(p.qty) || 1, status: p.status, amount: Number(p.amount) || 0, notes: p.notes || '', dueDate: p.dueDate || '' });
        if (p.paidFromAccount && Number(p.amount) > 0) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'هزینه', category: 'تجهیزات و کار', fromAccount: normFa(p.paidFromAccount), toAccount: '', client: normFa(p.client), amount: Number(p.amount), notes: p.title, refId: p.id });
        }
      } else if (a === 'addShootDayBatch') {
        (p.items || []).forEach(it => {
          s.workItems.unshift({ id: it.id, date: p.date, client: normFa(p.client), type: it.type, title: it.title, qty: Number(it.qty) || 1, status: it.status, amount: Number(it.amount) || 0, notes: it.notes || '', dueDate: it.dueDate || '' });
          if (it.paidFromAccount && Number(it.amount) > 0) {
            s.transactions.unshift({ id: it.linkedTxId || genId('tx'), date: p.date, type: 'هزینه', category: 'تجهیزات و کار', fromAccount: normFa(it.paidFromAccount), toAccount: '', client: normFa(p.client), amount: Number(it.amount), notes: it.title, refId: it.id });
          }
        });
      } else if (a === 'updateWorkItem') {
        const w = s.workItems.find(x => x.id === p.id);
        if (w) Object.assign(w, { date: p.date, client: normFa(p.client), type: p.type, title: p.title, qty: Number(p.qty) || 1, status: p.status, amount: Number(p.amount) || 0, notes: p.notes || '', dueDate: p.dueDate || '' });
        const lt = s.transactions.find(t => t.refId === p.id);
        if (lt) Object.assign(lt, { date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.title + (p.notes ? ' - ' + p.notes : '') });
      } else if (a === 'updateWorkStatus') {
        const w = s.workItems.find(x => x.id === p.id);
        if (w) { w.status = p.newStatus; if (p.finalAmount !== undefined && p.finalAmount !== null && p.finalAmount !== '') w.amount = Number(p.finalAmount) || 0; }
      } else if (a === 'bulkDeliverClientEditing') {
        const set = new Set(p.ids || []);
        s.workItems.forEach(w => { if (set.has(w.id)) w.status = 'تحویل شده'; });
      } else if (a === 'deleteWorkItem') {
        s.workItems = s.workItems.filter(x => x.id !== p.id);
        s.transactions = s.transactions.filter(t => t.refId !== p.id);
      } else if (a === 'addPayment') {
        s.payments.unshift({ id: p.id, date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, method: p.method || '', notes: p.notes || '', toAccount: normFa(p.toAccount) });
        if (p.toAccount) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'درآمد', category: 'درآمد پروژه', fromAccount: '', toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client), refId: p.id });
        }
      } else if (a === 'updatePayment') {
        const py = s.payments.find(x => x.id === p.id);
        if (py) Object.assign(py, { date: p.date, client: normFa(p.client), amount: Number(p.amount) || 0, method: p.method || '', notes: p.notes || '', toAccount: normFa(p.toAccount) });
        const ltIdx = s.transactions.findIndex(t => t.refId === p.id);
        if (ltIdx !== -1) {
          if (p.toAccount) Object.assign(s.transactions[ltIdx], { date: p.date, toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client) });
          else s.transactions.splice(ltIdx, 1);
        } else if (p.toAccount) {
          s.transactions.unshift({ id: p.linkedTxId || genId('tx'), date: p.date, type: 'درآمد', category: 'درآمد پروژه', fromAccount: '', toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || ('واریزی از ' + p.client), refId: p.id });
        }
      } else if (a === 'deletePayment') {
        s.payments = s.payments.filter(x => x.id !== p.id);
        s.transactions = s.transactions.filter(t => t.refId !== p.id);
      } else if (a === 'addTransaction') {
        s.transactions.unshift({ id: p.id, date: p.date, type: p.type, category: p.category, fromAccount: normFa(p.fromAccount), toAccount: normFa(p.toAccount), client: normFa(p.client), amount: Number(p.amount) || 0, notes: p.notes || '', refId: p.refId || '', excludeFromIncome: !!p.excludeFromIncome });
      } else if (a === 'updateTransaction') {
        const tx = s.transactions.find(x => x.id === p.id);
        if (tx) Object.assign(tx, { date: p.date, type: p.type, category: p.category, fromAccount: normFa(p.fromAccount), toAccount: normFa(p.toAccount), client: normFa(p.client !== undefined ? p.client : tx.client), amount: Number(p.amount) || 0, notes: p.notes || '', excludeFromIncome: !!p.excludeFromIncome });
      } else if (a === 'deleteTransaction') {
        s.transactions = s.transactions.filter(x => x.id !== p.id);
      } else if (a === 'savePresets') {
        s.presets = p.presets || [];
      } else if (a === 'saveFixedBills') {
        s.fixedBills = p.bills || [];
      } else if (a === 'applyFixedBillsBatch') {
        (p.bills || []).forEach(b => s.transactions.unshift({ id: b.txId || genId('tx'), date: p.date, type: 'هزینه', category: b.category, fromAccount: normFa(b.fromAccount), toAccount: '', client: '', amount: Number(b.amount) || 0, notes: b.label, refId: '' }));
      }
    }

    let __txVer = 0;
    function recalcDerived(s) {
      __txVer++;
      s.clients.forEach(c => {
        const ws = s.workItems.filter(w => w.client === c.name);
        const ps = s.payments.filter(p => p.client === c.name);
        const qtySum = arr => arr.reduce((n, w) => n + (Number(w.qty) || 1), 0);
        c.deliveredCount = qtySum(ws.filter(w => isWorkUnit(w) && isWorkDone(w)));
        c.pendingCount = qtySum(ws.filter(w => isWorkUnit(w) && isWorkOpen(w)));
        c.billedTotal = ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده').reduce((sum, w) => sum + w.amount, 0);
        c.pendingTotal = ws.filter(isWorkOpen).reduce((sum, w) => sum + w.amount, 0);
        c.paidTotal = ps.reduce((sum, p) => sum + p.amount, 0);
        c.balance = c.billedTotal - c.paidTotal;
        c.status = c.balance > 0 ? 'طلب تو' : (c.balance < 0 ? 'اعتبار کارفرما' : 'تسویه');
      });
      s.accounts.forEach(a => {
        a.totalIn = s.transactions.filter(t => t.toAccount === a.name).reduce((sum, t) => sum + t.amount, 0);
        a.totalOut = s.transactions.filter(t => t.fromAccount === a.name).reduce((sum, t) => sum + t.amount, 0);
        a.currentBalance = a.initialBalance + a.totalIn - a.totalOut;
      });
    }

    function rebuildState() {
      const cloned = JSON.parse(JSON.stringify(serverSnapshot));
      for (let i = 0; i < offlineQueue.length; i++) {
        applyOp(cloned, offlineQueue[i]);
      }
      recalcDerived(cloned);
      state = cloned;
    }

    let _saveTimer = null;
    function saveStorageNow() {
      if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; }
      try {
        localStorage.setItem(SNAP_KEY, JSON.stringify(serverSnapshot));
        localStorage.setItem(QUEUE_KEY, JSON.stringify(offlineQueue));
        localStorage.setItem(DLQ_KEY, JSON.stringify(deadLetterQueue));
        localStorage.setItem(CFG_KEY, JSON.stringify(config));
      } catch (e) {
        showToast('هشدار: حافظه مرورگر پر است و تغییرات ذخیره نشد!');
      }
    }
    function saveStorage(immediate) {
      if (immediate) { saveStorageNow(); return; }
      if (_saveTimer) clearTimeout(_saveTimer);
      _saveTimer = setTimeout(saveStorageNow, 150);
    }
    window.addEventListener('pagehide', saveStorageNow);

    function loadStorage() {
      try {
        isPrivacyOn = localStorage.getItem(PRIV_KEY) === '1';
        const c = JSON.parse(localStorage.getItem(CFG_KEY) || 'null');
        if (c && typeof c === 'object') config = { apiUrl: c.apiUrl || '', secretKey: c.secretKey || '' };
        const q = JSON.parse(localStorage.getItem(QUEUE_KEY) || 'null');
        if (Array.isArray(q)) offlineQueue = q;
        const d = JSON.parse(localStorage.getItem(DLQ_KEY) || 'null');
        if (Array.isArray(d)) deadLetterQueue = d;
        const s = JSON.parse(localStorage.getItem(SNAP_KEY) || 'null');
        if (s) { serverSnapshot = normalizeState(s); __txDataReady = true; }
      } catch (e) {}
    }

    function anySheetOpen() {
      return !!document.querySelector('.sheet-backdrop.open');
    }

    function updateSyncUI(mode, text) {
      const _sd = document.getElementById('syncDot');
      const connected = !!(config.apiUrl && config.secretKey);
      const effectiveMode = !connected ? 'off' : (mode || '');
      const tip = !connected ? 'حالت آفلاین محلی — برای اتصال به گوگل شیت لمس کن' : (text || 'آماده — برای همگام‌سازی لمس کن');
      if (_sd) { _sd.className = 'sync-dot-mini' + (effectiveMode ? ' ' + effectiveMode : ''); _sd.title = tip; }
      const _sbBtn = document.getElementById('syncStatusBtn');
      if (_sbBtn) { _sbBtn.title = tip; _sbBtn.classList.toggle('is-syncing', effectiveMode === 'syncing'); _sbBtn.classList.toggle('is-off', effectiveMode === 'off'); }
      const _st = document.getElementById('syncText');
      if (_st) _st.textContent = text || '';
      const _cnt = document.getElementById('syncCountBadge');
      if (_cnt) {
        const qLen = (typeof offlineQueue !== 'undefined' && Array.isArray(offlineQueue)) ? offlineQueue.length : 0;
        if (connected && (effectiveMode === 'syncing' || qLen > 0)) {
          _cnt.textContent = qLen > 0 ? toFa(qLen) : '…';
          _cnt.style.display = 'inline-flex';
        } else {
          _cnt.style.display = 'none';
        }
      }
      const _bn = document.getElementById('setupBanner');
      if (_bn) _bn.style.display = 'none';
    }

    // ==================== صف همگام‌سازی ضدتداخل + Undo ماندگار ====================
    function enqueueOp(action, payload, toastMsg, undoOptions) {
      if (toastMsg || (undoOptions && undoOptions.label)) haptic(undoOptions && undoOptions.label ? 20 : 12);
      const op = {
        id: genId('op'),
        action: action,
        payload: payload || {},
        createdAt: Date.now()
      };
      if (undoOptions && undoOptions.delayMs) {
        op.undoUntil = Date.now() + undoOptions.delayMs;
      }

      if (config.apiUrl && config.secretKey) {
        offlineQueue.push(op);
      } else {
        // در حالت محلیِ بدون سرور، مستقیم روی serverSnapshot اعمال می‌شود
        if (op.undoUntil) {
          offlineQueue.push(op);
        } else {
          applyOp(serverSnapshot, op);
        }
      }

      rebuildState();
      saveStorage();
      renderAll();
      if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();

      if (undoOptions && undoOptions.label) {
        // حذف قبلیِ در انتظار «برگرداندن» را اول نهایی کن تا در صف گیر نکند
        if (activeUndoOpId && activeUndoOpId !== op.id) {
          const prevId = activeUndoOpId;
          const pIdx = offlineQueue.findIndex(x => x.id === prevId);
          if (pIdx !== -1) {
            if (!config.apiUrl || !config.secretKey) {
              applyOp(serverSnapshot, offlineQueue[pIdx]);
              offlineQueue.splice(pIdx, 1);
              rebuildState(); saveStorage();
            } else {
              offlineQueue[pIdx].undoUntil = Date.now();
              saveStorage();
              scheduleFlush();
            }
          }
          activeUndoOpId = null;
        }
        activeUndoOpId = op.id;
        document.getElementById('undoText').textContent = undoOptions.label;
        document.getElementById('undoBar').classList.add('show');
        clearTimeout(undoBarTimer);
        undoBarTimer = setTimeout(() => {
          document.getElementById('undoBar').classList.remove('show');
          if (!config.apiUrl || !config.secretKey) {
            const idx = offlineQueue.findIndex(x => x.id === op.id);
            if (idx !== -1) {
              applyOp(serverSnapshot, offlineQueue[idx]);
              offlineQueue.splice(idx, 1);
              rebuildState(); saveStorage();
            }
          } else {
            scheduleFlush();
          }
          activeUndoOpId = null;
        }, undoOptions.delayMs || 5000);
      } else {
        if (toastMsg) showToast(toastMsg);
        scheduleFlush();
      }
    }

    function executeUndo() {
      if (!activeUndoOpId) return;
      clearTimeout(undoBarTimer);
      offlineQueue = offlineQueue.filter(op => op.id !== activeUndoOpId);
      activeUndoOpId = null;
      document.getElementById('undoBar').classList.remove('show');
      rebuildState();
      saveStorage();
      renderAll();
      if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();
      showToast('حذف لغو و بازگردانی شد');
    }

    async function callApi(action, payload) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
      try {
        const res = await fetch(config.apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          signal: ctrl.signal,
          body: JSON.stringify({ key: config.secretKey, action: action, payload: payload || {} })
        });
        const json = await res.json();
        if (!json || !json.ok) throw new Error((json && json.error) || 'پاسخ نامعتبر از سرور');
        return json;
      } finally {
        clearTimeout(timer);
      }
    }

    function scheduleFlush() {
      if (!config.apiUrl || !config.secretKey) return;
      if (!navigator.onLine) {
        updateSyncUI('offline', offlineQueue.length ? (toFa(offlineQueue.length) + ' مورد در صف آفلاین') : 'آفلاین');
        return;
      }
      syncPromise = syncPromise.then(() => flushQueueLoop()).catch(() => {});
    }

    async function flushQueueLoop() {
      let didFetchFresh = false;
      if (!config.apiUrl || !config.secretKey || !navigator.onLine) return;
      while (navigator.onLine) {
        const now = Date.now();
        const ready = offlineQueue.filter(op => !op.undoUntil || op.undoUntil <= now);
        if (!ready.length) break;

        isSyncing = true;
        updateSyncUI('syncing', 'در حال همگام‌سازی ' + toFa(ready.length) + ' مورد...');
        const batch = ready.slice(0, 40);
        const batchIds = new Set(batch.map(o => o.id));

        try {
          const json = await callApi('batchSync', { ops: batch });
          const results = Array.isArray(json.results) ? json.results : [];
          const failedMap = {};
          results.forEach(r => { if (!r.ok) failedMap[r.id] = r.error || 'خطای نامشخص'; });

          // انتقال عملیات‌های خطادار به صف خطا (Dead-Letter Queue) تا بقیه صف قفل نشود
          batch.forEach(op => {
            if (failedMap[op.id]) {
              deadLetterQueue.push({ ...op, error: failedMap[op.id], failedAt: Date.now() });
            }
          });

          offlineQueue = offlineQueue.filter(op => !batchIds.has(op.id));
          if (json.data) { serverSnapshot = normalizeState(json.data); didFetchFresh = true; __txDataReady = true; }
          rebuildState();
          if (json.data && json.data.cloudExtras) { applyCloudExtrasFromServer(json.data.cloudExtras); reconcileSubsWithTransactions(); }
          saveStorage();
          renderAll();
          if (activeClientId && document.getElementById('clientDetailSheet').classList.contains('open')) renderClientDetail();

          if (deadLetterQueue.length) {
            updateSyncUI('error', toFa(deadLetterQueue.length) + ' خطا در صف (تنظیمات)');
          } else {
            updateSyncUI('', 'متصل و همگام');
          }
        } catch (err) {
          updateSyncUI('offline', toFa(offlineQueue.length) + ' مورد در انتظار اتصال');
          break;
        } finally {
          isSyncing = false;
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
        }
      }
      return didFetchFresh;
    }

    function syncNow(manual) {
      if (!config.apiUrl || !config.secretKey) {
        updateSyncUI('offline', 'حالت آفلاین محلی');
        if (manual) openSettingsSheet('gen');
        return;
      }
      if (!navigator.onLine) {
        updateSyncUI('offline', 'آفلاین' + (offlineQueue.length ? '، ' + toFa(offlineQueue.length) + ' در صف' : ''));
        if (manual) showToast('اینترنت قطع است؛ اطلاعات محلی نمایش داده می‌شود');
        return;
      }
      syncPromise = syncPromise.then(async () => {
        const coldSync = !state.accounts.length && !state.clients.length && !state.transactions.length;
        if (coldSync) document.body.classList.add('is-cold-sync');
        else if (manual) document.body.classList.add('is-manual-sync');
        const alreadyFresh = await flushQueueLoop();
        if (alreadyFresh && !manual) {
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
          return;
        }
        isSyncing = true;
        updateSyncUI('syncing', 'در حال بروزرسانی...');
        try {
          const json = await callApi('getAppData', { nocache: !!manual });
          if (json.data) { serverSnapshot = normalizeState(json.data); __txDataReady = true; }
          rebuildState();
          if (json.data && json.data.cloudExtras) { applyCloudExtrasFromServer(json.data.cloudExtras); reconcileSubsWithTransactions(); }
          saveStorage();
          renderAll();
          updateSyncUI(deadLetterQueue.length ? 'error' : '', deadLetterQueue.length ? (toFa(deadLetterQueue.length) + ' خطا در صف') : 'متصل و همگام');
          if (manual) showToast('اطلاعات از گوگل شیت بروزرسانی شد');
        } catch (err) {
          updateSyncUI('offline', 'خطا در اتصال');
          if (manual) showToast(err.message || 'خطا در ارتباط با گوگل شیت');
        } finally {
          isSyncing = false;
          document.body.classList.remove('is-cold-sync', 'is-manual-sync');
        }
      }).catch(() => {});
    }

    // ==================== تم و دکمه چشم ====================
    function updatePrivacyBtn() {
      document.getElementById('privacyBtn').innerHTML = isPrivacyOn
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    }
    function togglePrivacy() {
      isPrivacyOn = !isPrivacyOn;
      try { localStorage.setItem(PRIV_KEY, isPrivacyOn ? '1' : '0'); } catch (e) {}
      updatePrivacyBtn();
      renderHome();
      renderWallet(); renderDailyAllowanceCard(); if (activeWalletSubTab === 'plan') renderWalletPlanPane(); if (typeof renderWalletDebtsPane === 'function') renderWalletDebtsPane(); if (activeWalletSubTab === 'subs') renderWalletSubsPane();
    }
    function getCurrentTheme() {
      if (document.body.classList.contains('light')) return 'light';
      if (document.body.classList.contains('amoled')) return 'amoled';
      if (document.body.classList.contains('navy')) return 'navy';
      return 'dark';
    }
    function applyTheme(mode, notify) {
      const m = (mode === 'light' || mode === 'amoled' || mode === 'navy') ? mode : 'dark';
      document.body.classList.remove('light', 'amoled', 'navy');
      if (m !== 'dark') document.body.classList.add(m);
      try { localStorage.setItem('cutkif_theme', m); } catch (e) {}
      const bgCol = m === 'amoled' ? '#000000' : (m === 'light' ? '#F6F6F4' : (m === 'navy' ? '#0C121C' : '#0A0C11'));
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', bgCol);
      document.documentElement.setAttribute('data-theme', m);
      document.documentElement.style.background = bgCol;
      updateThemeBtn();
      if (notify) {
        const labels = { dark: 'تم ابسیدین جیب فعال شد', navy: 'تم سرمه‌ای شب فعال شد', amoled: 'تم مشکی مطلق فعال شد', light: 'تم روشن فعال شد' };
        showToast(labels[m]);
      }
    }
    function updateThemeBtn() {
      const mode = getCurrentTheme();
      const dBtn = document.getElementById('segThemeDark');
      const nBtn = document.getElementById('segThemeNavy');
      const aBtn = document.getElementById('segThemeAmoled');
      const lBtn = document.getElementById('segThemeLight');
      if (dBtn) dBtn.classList.toggle('active', mode === 'dark');
      if (nBtn) nBtn.classList.toggle('active', mode === 'navy');
      if (aBtn) aBtn.classList.toggle('active', mode === 'amoled');
      if (lBtn) lBtn.classList.toggle('active', mode === 'light');
    }
    function toggleTheme() {
      const cur = getCurrentTheme();
      const next = cur === 'dark' ? 'amoled' : (cur === 'amoled' ? 'light' : 'dark');
      applyTheme(next, true);
    }

    // ==================== ناوبری و تنظیمات ====================
    let activeView = 'home';
    const dirtyViews = { home: true, clients: true, tasks: true, wallet: true };
    function renderViewIfDirty(v) {
      if (!dirtyViews[v]) return;
      dirtyViews[v] = false;
      if (v === 'home') renderHome();
      else if (v === 'clients') renderClients();
      else if (v === 'tasks') { renderWorks(); renderReminders(); }
      else if (v === 'wallet') renderWallet();
    }
    // ==================== v1.0.1: Silky JS-Spring Liquid Glass Engine ====================
    function createGlassSpring(el, opts) {
      const cfg = opts || {};
      const k = cfg.k || 380;
      const zeta = cfg.zeta || 0.88; // ~1% gentle liquid settle, zero harsh bounce
      const c = 2 * Math.sqrt(k) * zeta;
      const maxStretch = cfg.maxStretch || 0.13;
      const squeezeRatio = cfg.squeezeRatio || 0.42;
      let x = 0, v = 0, target = 0, raf = 0, last = 0, scaleBaseX = 1, scaleBaseY = 1, initialized = false;
      const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const paint = () => {
        const stretch = 1 + Math.min(maxStretch, Math.abs(v) / 3400);
        const sx = (stretch * scaleBaseX).toFixed(4);
        const sy = ((1 - (stretch - 1) * squeezeRatio) * scaleBaseY).toFixed(4);
        el.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0) scale(' + sx + ', ' + sy + ')';
      };
      function step(t) {
        const dt = Math.min(0.032, Math.max(0.001, (t - last) / 1000));
        last = t;
        v += (k * (target - x) - c * v) * dt;
        x += v * dt;
        paint();
        if (Math.abs(target - x) < 0.25 && Math.abs(v) < 5) {
          x = target; v = 0; paint(); raf = 0;
          el.classList.remove('lg-moving');
          return;
        }
        raf = requestAnimationFrame(step);
      }
      return {
        to(nx, instant) {
          target = nx;
          if (instant || !initialized || reducedMotion()) {
            initialized = true;
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            x = nx; v = 0;
            el.classList.remove('lg-moving');
            paint();
            return;
          }
          if (Math.abs(target - x) < 0.5 && Math.abs(v) < 5) {
            x = target; v = 0; paint(); return;
          }
          el.classList.add('lg-moving');
          if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
        },
        follow(nx) {
          initialized = true;
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          v = Math.max(-2400, Math.min(2400, (nx - x) * 55));
          x = target = nx;
          el.classList.add('lg-moving');
          paint();
        },
        setPress(pressed, px, py) {
          scaleBaseX = pressed ? (px || 1.06) : 1;
          scaleBaseY = pressed ? (py || 1.04) : 1;
          paint();
        },
        getX() { return x; }
      };
    }

    let _navSpring = null;
    let _navTabCache = null;
    let _navCacheWidth = 0;

    function rebuildNavTabCache() {
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) { _navTabCache = null; return null; }
      const nav = document.getElementById('bottomNav');
      if (!nav) return null;
      const navRect = nav.getBoundingClientRect();
      if (!navRect.width) return null;
      const map = {};
      let firstW = 0;
      nav.querySelectorAll('.nav-btn[data-view]').forEach(btn => {
        const r = btn.getBoundingClientRect();
        if (r.width > 0) {
          const w = Math.round(r.width);
          if (!firstW) firstW = w;
          map[btn.getAttribute('data-view')] = { x: Math.round(r.left - navRect.left), w };
        }
      });
      if (Object.keys(map).length) {
        _navTabCache = map;
        _navCacheWidth = Math.round(navRect.width);
        const pill = document.getElementById('navGlassPill');
        if (pill && firstW) {
          pill.style.width = firstW + 'px';
          ensureLiquidGlassFilter(firstW, Math.max(46, Math.round(pill.offsetHeight || 50)));
        }
      }
      return _navTabCache;
    }

    function updateNavGlassPill(animate) {
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) return;
      const pill = document.getElementById('navGlassPill');
      const nav = document.getElementById('bottomNav');
      if (!pill || !nav) return;
      if (!_navSpring || _navSpring._el !== pill) {
        _navSpring = createGlassSpring(pill, { k: 380, zeta: 0.88, maxStretch: 0.13, squeezeRatio: 0.42 });
        _navSpring._el = pill;
      }
      if (!_navTabCache || Math.abs((nav.offsetWidth || 0) - _navCacheWidth) > 2) {
        rebuildNavTabCache();
      }
      const activeBtn = nav.querySelector('.nav-btn.active');
      if (!activeBtn) { pill.style.opacity = '0'; return; }
      const viewKey = activeBtn.getAttribute('data-view');
      let entry = _navTabCache && viewKey ? _navTabCache[viewKey] : null;
      if (!entry) {
        const navRect = nav.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        if (btnRect.width > 0 && navRect.width > 0) {
          entry = { x: Math.round(btnRect.left - navRect.left), w: Math.round(btnRect.width) };
        } else if (activeBtn.offsetWidth > 0) {
          entry = { x: activeBtn.offsetLeft, w: activeBtn.offsetWidth };
        } else {
          pill.style.opacity = '0';
          return;
        }
      }
      if (pill.style.width !== entry.w + 'px') {
        pill.style.width = entry.w + 'px';
        ensureLiquidGlassFilter(entry.w, Math.max(46, Math.round(pill.offsetHeight || 50)));
      }
      pill.style.opacity = '1';
      _navSpring.to(entry.x, animate === false);
    }

    let _lgLastKey = '';
    function ensureLiquidGlassFilter(w, h) {
      if (typeof document === 'undefined' || !w || !h) return;
      const key = w + 'x' + h;
      if (_lgLastKey === key && document.getElementById('jibLiquidGlassFilter')) return;
      _lgLastKey = key;
      try {
        const strong = (typeof matchMedia === 'function' && matchMedia('(hover:hover) and (pointer:fine)').matches) || ((navigator.deviceMemory || 4) >= 6);
        const isChromium = /Chrome|Chromium|Edg\//.test(navigator.userAgent) && !/Firefox/.test(navigator.userAgent);
        if (!strong || !isChromium) {
          document.documentElement.classList.remove('has-lg-refract');
          return;
        }
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d');
        if (!ctx) return;
        const img = ctx.createImageData(w, h);
        const d = img.data;
        const r = Math.min(w, h) / 2;
        const bezel = Math.min(11, r * 0.44);
        const hx = w / 2 - r;
        const hy = h / 2 - r;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const px = x - w / 2;
            const py = y - h / 2;
            const qx = Math.max(0, Math.abs(px) - hx);
            const qy = Math.max(0, Math.abs(py) - hy);
            const distFromCenterArc = Math.hypot(qx, qy);
            const sdf = distFromCenterArc - r;
            let dx = 0, dy = 0;
            if (sdf <= 0 && sdf > -bezel) {
              const t = 1 - (-sdf / bezel);
              const mag = Math.pow(t, 1.85);
              let nx = 0, ny = 0;
              if (distFromCenterArc > 0.001) {
                nx = (qx / distFromCenterArc) * (px < 0 ? -1 : 1);
                ny = (qy / distFromCenterArc) * (py < 0 ? -1 : 1);
              } else {
                ny = py < 0 ? -1 : 1;
              }
              dx = -nx * mag;
              dy = -ny * mag;
            }
            const idx = (y * w + x) * 4;
            d[idx]     = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
            d[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
            d[idx + 2] = 128;
            d[idx + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
        const dataUrl = cv.toDataURL('image/png');
        let svg = document.getElementById('jibLiquidGlassSvg');
        if (!svg) {
          svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.id = 'jibLiquidGlassSvg';
          svg.setAttribute('aria-hidden', 'true');
          svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;overflow:hidden;';
          document.body.appendChild(svg);
        }
        svg.innerHTML =
          '<defs><filter id="jibLiquidGlassFilter" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">' +
            '<feImage href="' + dataUrl + '" x="0" y="0" width="' + w + '" height="' + h + '" result="dispMap" preserveAspectRatio="none"/>' +
            '<feDisplacementMap in="SourceGraphic" in2="dispMap" scale="5.5" xChannelSelector="R" yChannelSelector="G" result="dispR"/>' +
            '<feColorMatrix in="dispR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanR"/>' +
            '<feDisplacementMap in="SourceGraphic" in2="dispMap" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="dispG"/>' +
            '<feColorMatrix in="dispG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanG"/>' +
            '<feDisplacementMap in="SourceGraphic" in2="dispMap" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="dispB"/>' +
            '<feColorMatrix in="dispB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="chanB"/>' +
            '<feBlend in="chanR" in2="chanG" mode="screen" result="rg"/>' +
            '<feBlend in="rg" in2="chanB" mode="screen"/>' +
          '</filter></defs>';
        document.documentElement.classList.add('has-lg-refract');
      } catch (_) {}
    }

    // iOS 26 Liquid Glass press-to-inflate & drag-to-slide across bottom tabs (with pointer capture & quantized angle)
    (function initLiquidGlassDrag() {
      if (typeof document === 'undefined') return;
      document.addEventListener('DOMContentLoaded', () => {
        const nav = document.getElementById('bottomNav');
        const pill = document.getElementById('navGlassPill');
        if (!nav || !pill) return;
        let dragging = false, startX = 0, movedEnough = false, hoverBtn = null, rafId = 0, lastClientX = 0;
        let cachedNavRect = null, cachedPillW = 64, lastQAngle = -1, capturedTarget = null, capturedId = null;
        const navBtns = () => Array.from(nav.querySelectorAll('.nav-btn'));
        function btnAtX(clientX) {
          let best = null, bestD = 1e9;
          navBtns().forEach(b => {
            const r = b.getBoundingClientRect();
            const d = Math.abs(clientX - (r.left + r.width / 2));
            if (d < bestD) { bestD = d; best = b; }
          });
          return best;
        }
        nav.addEventListener('pointerdown', (e) => {
          if (window.innerWidth >= 1024) return;
          if (e.target.closest('.fab-center')) return;
          const btn = e.target.closest('.nav-btn');
          if (!btn) return;
          dragging = true;
          movedEnough = false;
          startX = e.clientX;
          lastClientX = e.clientX;
          lastQAngle = -1;
          cachedNavRect = nav.getBoundingClientRect();
          cachedPillW = pill.offsetWidth || 64;
          hoverBtn = btn;
          try { if (btn.setPointerCapture) { btn.setPointerCapture(e.pointerId); capturedTarget = btn; capturedId = e.pointerId; } } catch (_) {}
          pill.classList.add('is-pressed');
          if (_navSpring) _navSpring.setPress(true, 1.065, 1.045);
        }, { passive: true });
        window.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          lastClientX = e.clientX;
          if (Math.abs(lastClientX - startX) > 9) movedEnough = true;
          if (!movedEnough) return;
          if (rafId) return;
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            if (!dragging || !cachedNavRect) return;
            const minX = 6, maxX = Math.max(6, cachedNavRect.width - cachedPillW - 6);
            const targetX = Math.max(minX, Math.min(maxX, lastClientX - cachedNavRect.left - cachedPillW / 2));
            pill.classList.add('is-dragging');
            if (_navSpring) _navSpring.follow(targetX);
            const rel = (lastClientX - cachedNavRect.left) / Math.max(1, cachedNavRect.width);
            const qAngle = Math.round((150 + rel * 120) / 15) * 15;
            if (qAngle !== lastQAngle) { lastQAngle = qAngle; pill.style.setProperty('--lg-angle', qAngle + 'deg'); }
            hoverBtn = btnAtX(lastClientX);
          });
        }, { passive: true });
        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          try { if (capturedTarget && capturedTarget.releasePointerCapture && capturedId !== null) capturedTarget.releasePointerCapture(capturedId); } catch (_) {}
          capturedTarget = null; capturedId = null;
          pill.classList.remove('is-pressed', 'is-dragging');
          pill.style.removeProperty('--lg-angle');
          if (_navSpring) _navSpring.setPress(false);
          if (movedEnough && hoverBtn) {
            hoverBtn.click();
          } else {
            updateNavGlassPill(true);
          }
        };
        window.addEventListener('pointerup', endDrag, { passive: true });
        window.addEventListener('pointercancel', endDrag, { passive: true });
      });
    })();

    const _segSprings = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    function getSegSpring(lens) {
      if (!_segSprings) return createGlassSpring(lens, { k: 400, zeta: 0.88, maxStretch: 0.10, squeezeRatio: 0.38 });
      let sp = _segSprings.get(lens);
      if (!sp) {
        sp = createGlassSpring(lens, { k: 400, zeta: 0.88, maxStretch: 0.10, squeezeRatio: 0.38 });
        _segSprings.set(lens, sp);
      }
      return sp;
    }

    function syncSegmentedGlass(seg, animate) {
      if (!seg) return;
      const active = seg.querySelector('.seg-btn.active, .hero-safe-opt.active, .set-tab-pill.active');
      let lens = seg.querySelector(':scope > .seg-glass-pill');
      if (!active || !seg.offsetWidth) {
        if (lens) lens.style.opacity = '0';
        return;
      }
      if (!lens) {
        lens = document.createElement('span');
        lens.className = 'seg-glass-pill';
        lens.setAttribute('aria-hidden', 'true');
        seg.insertBefore(lens, seg.firstChild);
      }
      const segRect = seg.getBoundingClientRect();
      const btnRect = active.getBoundingClientRect();
      if (!btnRect.width || !segRect.width) return;
      const x = Math.round(btnRect.left - segRect.left);
      const w = Math.round(btnRect.width);
      const prevX = lens.dataset && lens.dataset.gx !== undefined ? Number(lens.dataset.gx) : null;
      const isInitial = prevX === null || animate === false;
      if (lens.dataset) lens.dataset.gx = String(x);
      if (lens.style.width !== w + 'px') lens.style.width = w + 'px';
      lens.style.opacity = '1';
      getSegSpring(lens).to(x, isInitial);
    }

    function syncSegForBtn(btn, animate) {
      if (!btn || !btn.closest) return;
      const seg = btn.closest('.segmented, .hero-safe-seg, .settings-tab-grid');
      if (seg) requestAnimationFrame(() => syncSegmentedGlass(seg, animate !== false));
    }

    function syncAllSegmentedGlass(root, animate) {
      const scope = root || document;
      scope.querySelectorAll('.segmented, .hero-safe-seg, .settings-tab-grid').forEach(s => syncSegmentedGlass(s, animate));
    }

    // Delegated Liquid Glass press-to-inflate & rAF drag-to-slide for ALL segmented controls (with pointer capture)
    (function initSegmentedGlassDrag() {
      if (typeof document === 'undefined') return;
      let activeSeg = null, activeLens = null, dragging = false, startX = 0, movedEnough = false;
      let hoverBtn = null, rafId = 0, lastClientX = 0, cachedSegRect = null, cachedLensW = 48, lastQAngle = -1;
      let capturedTarget = null, capturedId = null;
      const segSelector = '.segmented, .hero-safe-seg, .settings-tab-grid';
      const btnSelector = '.seg-btn, .hero-safe-opt, .set-tab-pill';
      function btnAtX(seg, clientX) {
        let best = null, bestD = 1e9;
        seg.querySelectorAll(btnSelector).forEach(b => {
          const r = b.getBoundingClientRect();
          const d = Math.abs(clientX - (r.left + r.width / 2));
          if (d < bestD) { bestD = d; best = b; }
        });
        return best;
      }
      document.addEventListener('pointerdown', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest(btnSelector) : null;
        if (!btn) return;
        const seg = btn.closest(segSelector);
        if (!seg) return;
        const lens = seg.querySelector(':scope > .seg-glass-pill');
        if (!lens) return;
        activeSeg = seg;
        activeLens = lens;
        dragging = true;
        movedEnough = false;
        startX = e.clientX;
        lastClientX = e.clientX;
        lastQAngle = -1;
        cachedSegRect = seg.getBoundingClientRect();
        cachedLensW = lens.offsetWidth || btn.offsetWidth || 48;
        hoverBtn = btn;
        try { if (btn.setPointerCapture) { btn.setPointerCapture(e.pointerId); capturedTarget = btn; capturedId = e.pointerId; } } catch (_) {}
        lens.classList.add('is-pressed');
        getSegSpring(lens).setPress(true, 1.045, 1.025);
      }, { passive: true });
      window.addEventListener('pointermove', (e) => {
        if (!dragging || !activeSeg || !activeLens) return;
        lastClientX = e.clientX;
        if (Math.abs(lastClientX - startX) > 8) movedEnough = true;
        if (!movedEnough) return;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (!dragging || !cachedSegRect || !activeLens || !activeSeg) return;
          const minX = 3, maxX = Math.max(3, cachedSegRect.width - cachedLensW - 3);
          const targetX = Math.max(minX, Math.min(maxX, lastClientX - cachedSegRect.left - cachedLensW / 2));
          activeLens.classList.add('is-dragging');
          getSegSpring(activeLens).follow(targetX);
          const rel = (lastClientX - cachedSegRect.left) / Math.max(1, cachedSegRect.width);
          const qAngle = Math.round((150 + rel * 120) / 15) * 15;
          if (qAngle !== lastQAngle) { lastQAngle = qAngle; activeLens.style.setProperty('--lg-angle', qAngle + 'deg'); }
          hoverBtn = btnAtX(activeSeg, lastClientX);
        });
      }, { passive: true });
      const endSegDrag = () => {
        if (!dragging) return;
        dragging = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        try { if (capturedTarget && capturedTarget.releasePointerCapture && capturedId !== null) capturedTarget.releasePointerCapture(capturedId); } catch (_) {}
        capturedTarget = null; capturedId = null;
        const seg = activeSeg, lens = activeLens, btn = hoverBtn, moved = movedEnough;
        activeSeg = null; activeLens = null; hoverBtn = null;
        if (lens) {
          lens.classList.remove('is-pressed', 'is-dragging');
          lens.style.removeProperty('--lg-angle');
          getSegSpring(lens).setPress(false);
        }
        if (moved && btn && !btn.classList.contains('active')) {
          btn.click();
        } else if (seg) {
          syncSegmentedGlass(seg, true);
        }
      };
      window.addEventListener('pointerup', endSegDrag, { passive: true });
      window.addEventListener('pointercancel', endSegDrag, { passive: true });
    })();

    // v1.0.3: Floating voice FAB is 100% visible at rest, gently dims while scrolling, and restores when stationary
    (function initVoiceFabScrollDim() {
      if (typeof window === 'undefined') return;
      let idleTimer = null;
      const getFab = () => document.getElementById('voiceFab') || document.querySelector('.voice-fab');
      const setDim = (on) => {
        const fab = getFab();
        if (fab) fab.classList.toggle('is-dimmed', !!on);
      };
      const onScroll = () => {
        setDim(true);
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
          idleTimer = null;
          setDim(false);
        }, 480);
      };
      const clearNow = () => {
        if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; }
        setDim(false);
      };
      window.__checkMicDim = clearNow;
      window.addEventListener('scroll', onScroll, { passive: true });
      const bindFabTouch = () => {
        const fab = getFab();
        if (!fab || fab.dataset.dimBound) return;
        fab.dataset.dimBound = '1';
        fab.addEventListener('pointerdown', clearNow, { passive: true });
        fab.addEventListener('mouseenter', clearNow, { passive: true });
        setDim(false);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindFabTouch);
      else bindFabTouch();
      setTimeout(bindFabTouch, 250);
    })();

    document.addEventListener('click', function(ev) {
      const btn = ev.target && ev.target.closest ? ev.target.closest('.segmented .seg-btn, .hero-safe-seg .hero-safe-opt, .settings-tab-grid .set-tab-pill') : null;
      if (btn) syncSegForBtn(btn, true);
    }, true);
    window.addEventListener('resize', function() {
      rebuildNavTabCache();
      updateNavGlassPill(false);
      syncAllSegmentedGlass(document, false);
    });
    setTimeout(() => { rebuildNavTabCache(); updateNavGlassPill(false); syncAllSegmentedGlass(document, false); }, 120);
    function onSyncDotClick() {
      if (!config.apiUrl || !config.secretKey) {
        openSettingsSheet('api');
        showToast('برای همگام‌سازی ابری، اتصال به گوگل شیت را تنظیم کن');
      } else {
        syncNow(true);
      }
    }
    function switchView(v, swipeDir) { closeInfoTip();
      activeView = v;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      const _nBtn = document.querySelector('.nav-btn[data-view="' + v + '"]');
      if (_nBtn) _nBtn.classList.add('active');
      // 1) Start Liquid Glass pill spring IMMEDIATELY before heavy DOM render
      updateNavGlassPill(true);
      document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
      const _vEl = document.getElementById('view-' + v);
      if (_vEl) {
        _vEl.classList.remove('swipe-next', 'swipe-prev');
        _vEl.classList.add('active');
        if (swipeDir === 'next' || swipeDir === 'prev') {
          void _vEl.offsetWidth;
          _vEl.classList.add(swipeDir === 'next' ? 'swipe-next' : 'swipe-prev');
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      // 2) Render view & sync internal segmented pills on the next frame so pill never drops frame 1
      const finish = () => {
        renderViewIfDirty(v);
        syncAllSegmentedGlass(_vEl || document, false);
        if (window.__checkMicDim) window.__checkMicDim();
      };
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => setTimeout(finish, 0));
      else finish();
    }
    function setClientSubTab(tab) { switchView(tab === 'works' ? 'tasks' : 'clients'); }
    const openSheetStack = [];
    let isHandlingPopState = false;
    let ignoreNextPop = false;
    let pendingBackTimer = null;

    function openSheet(id) { closeInfoTip();
      const el = document.getElementById(id);
      if (!el || el.classList.contains('open')) return;
      if (pendingBackTimer) { clearTimeout(pendingBackTimer); pendingBackTimer = null; }
      const wasEmpty = openSheetStack.length === 0;
      el.style.zIndex = String(100 + openSheetStack.length * 2);
      el.classList.add('open');
      openSheetStack.push(id);
      if (document.body) document.body.classList.add('sheet-open');
      if (wasEmpty) {
        try {
          if (!(history.state && history.state.cutkifSheetOpen)) {
            history.pushState({ cutkifSheetOpen: true }, '');
          }
        } catch (e) {}
      }
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => requestAnimationFrame(() => syncAllSegmentedGlass(el, false)));
      }
    }
    function closeSheet(id, fromPop) { closeInfoTip();
      const el = document.getElementById(id);
      if (!el || !el.classList.contains('open')) return;
      if (id === 'aiVoiceSheet' && typeof stopVoiceRec === 'function') { try { stopVoiceRec(); } catch (e) {} }
      el.classList.remove('open');
      el.style.zIndex = '';
      const idx = openSheetStack.lastIndexOf(id);
      if (idx >= 0) openSheetStack.splice(idx, 1);
      if (document.body) document.body.classList.toggle('sheet-open', openSheetStack.length > 0);
      if (!fromPop && !isHandlingPopState && openSheetStack.length === 0) {
        if (pendingBackTimer) clearTimeout(pendingBackTimer);
        pendingBackTimer = setTimeout(() => {
          pendingBackTimer = null;
          if (openSheetStack.length === 0 && history.state && history.state.cutkifSheetOpen) {
            ignoreNextPop = true;
            try { history.back(); } catch (e) { ignoreNextPop = false; }
          }
        }, 30);
      }
    }
    window.addEventListener('popstate', () => {
      if (ignoreNextPop) { ignoreNextPop = false; return; }
      if (openSheetStack.length) {
        isHandlingPopState = true;
        const topId = openSheetStack[openSheetStack.length - 1];
        closeSheet(topId, true);
        isHandlingPopState = false;
        if (openSheetStack.length > 0) {
          try { history.pushState({ cutkifSheetOpen: true }, ''); } catch (e) {}
        }
      }
    });
    function backdropClose(e, id) { if (e.target.id === id) closeSheet(id); }

    // ==================== v68: کشیدن شیت به پایین برای بستن (مثل iOS/اندروید) ====================
    // از دستگیره/سرتیتر همیشه؛ از محتوای شیت فقط وقتی اسکرول در بالای شیت است. فیلد متنی و اسلایدرهای افقی دست نمی‌خورند.
    (function setupSheetSwipeClose() {
      let box = null, sheetId = '', startY = 0, startX = 0, startT = 0, lastY = 0, lastT = 0, dy = 0, dragging = false, decided = false, fromHead = false;
      function topSheetEl() {
        const id = openSheetStack.length ? openSheetStack[openSheetStack.length - 1] : '';
        return id ? document.getElementById(id) : null;
      }
      function resetBox(b) {
        if (!b) return;
        b.style.transition = ''; b.style.transform = ''; b.style.animation = '';
        const bd = b.parentElement; if (bd) bd.style.backgroundColor = '';
      }
      document.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) return;
        const sheet = topSheetEl();
        if (!sheet) return;
        const b = e.target && e.target.closest ? e.target.closest('.sheet-box') : null;
        if (!b || b.parentElement !== sheet) return;
        if (e.target.closest('input, textarea, select, [contenteditable="true"], .no-sheet-swipe')) return;
        box = b; sheetId = sheet.id;
        fromHead = !!e.target.closest('.sheet-handle, .sheet-head');
        startY = lastY = e.touches[0].clientY; startX = e.touches[0].clientX;
        startT = lastT = Date.now(); dy = 0; dragging = false; decided = false;
      }, { passive: true });
      document.addEventListener('touchmove', function(e) {
        if (!box) return;
        const y = e.touches[0].clientY, x = e.touches[0].clientX;
        const ddy = y - startY, ddx = x - startX;
        if (!decided) {
          if (Math.abs(ddy) < 8 && Math.abs(ddx) < 8) return;
          decided = true;
          // فقط کشیدن عمودی رو به پایین، و از محتوا فقط وقتی شیت در بالای اسکرول است
          if (ddy <= 0 || Math.abs(ddx) > Math.abs(ddy) || (!fromHead && box.scrollTop > 0)) { box = null; return; }
          dragging = true;
          box.style.animation = 'none';
          box.style.transition = 'none';
        }
        if (!dragging) return;
        if (e.cancelable) e.preventDefault();
        dy = Math.max(0, ddy);
        lastT = Date.now(); lastY = y;
        box.style.transform = 'translate3d(0,' + dy + 'px,0)';
        const bd = box.parentElement;
        if (bd) {
          const f = Math.max(0, 1 - dy / Math.max(240, box.offsetHeight));
          bd.style.backgroundColor = 'rgba(2, 6, 23, ' + (0.72 * f).toFixed(3) + ')';
        }
      }, { passive: false });
      function endDrag() {
        if (!box) return;
        const b = box, id = sheetId;
        box = null;
        if (!dragging) return;
        dragging = false;
        const dt = Math.max(1, Date.now() - startT);
        const velocity = dy / dt; // px per ms
        const threshold = Math.min(140, b.offsetHeight * 0.28);
        if (dy > threshold || (velocity > 0.55 && dy > 40)) {
          b.style.transition = 'transform 0.2s cubic-bezier(0.32, 0.72, 0, 1)';
          b.style.transform = 'translate3d(0,' + (b.offsetHeight + 40) + 'px,0)';
          setTimeout(() => { closeSheet(id); resetBox(b); }, 190);
        } else {
          b.style.transition = 'transform 0.26s cubic-bezier(0.32, 0.72, 0, 1)';
          b.style.transform = 'translate3d(0,0,0)';
          const bd = b.parentElement; if (bd) bd.style.backgroundColor = '';
          setTimeout(() => { b.style.transition = ''; b.style.transform = ''; }, 270);
        }
      }
      document.addEventListener('touchend', endDrag, { passive: true });
      document.addEventListener('touchcancel', endDrag, { passive: true });
    })();
    function openQuickMenu() { if (typeof syncQuickGridCols === 'function') syncQuickGridCols(); openSheet('quickSheet'); }

    function updatePinSettingsUI() {
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      const badge = document.getElementById('pinStatusBadge');
      if (badge) {
        badge.textContent = hasPin ? 'فعال' : 'غیرفعال';
        badge.className = 'pin-badge ' + (hasPin ? 'on' : 'off');
      }
      const setBtn = document.getElementById('btnPinSetOrChange');
      const remBtn = document.getElementById('btnPinRemove');
      if (setBtn) setBtn.textContent = hasPin ? 'تغییر رمز ۴ رقمی' : 'تنظیم رمز ۴ رقمی';
      if (remBtn) remBtn.style.display = hasPin ? 'block' : 'none';
      const ed = document.getElementById('pinEditorWrap');
      if (ed) ed.style.display = 'none';
      const oldInp = document.getElementById('cfgOldPin');
      const newInp = document.getElementById('cfgAppPin');
      if (oldInp) oldInp.value = '';
      if (newInp) newInp.value = '';
    }
    function togglePinEditor(force) {
      const ed = document.getElementById('pinEditorWrap');
      const open = typeof force === 'boolean' ? force : (ed.style.display === 'none');
      ed.style.display = open ? 'block' : 'none';
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      document.getElementById('pinOldWrap').style.display = hasPin ? 'block' : 'none';
      document.getElementById('cfgOldPin').value = '';
      document.getElementById('cfgAppPin').value = '';
      if (open) setTimeout(() => (hasPin ? document.getElementById('cfgOldPin') : document.getElementById('cfgAppPin')).focus(), 60);
    }
    async function saveNewAppPin() {
      const hasPin = !!localStorage.getItem(PIN_HASH_KEY);
      if (hasPin) {
        const oldVal = normFa(document.getElementById('cfgOldPin').value).replace(/[^\d]/g, '');
        if (oldVal.length !== 4) return showToast('رمز فعلی ۴ رقمی را وارد کن');
        const oldHash = await hashPin(oldVal);
        if (oldHash !== localStorage.getItem(PIN_HASH_KEY)) return showToast('رمز فعلی اشتباه است');
      }
      const pinVal = normFa(document.getElementById('cfgAppPin').value).replace(/[^\d]/g, '');
      if (pinVal.length !== 4) return showToast('رمز جدید باید دقیقاً ۴ رقم باشد');
      try { localStorage.setItem(PIN_HASH_KEY, await hashPin(pinVal)); } catch (e) {}
      updatePinSettingsUI();
      showToast(hasPin ? 'رمز ورود با موفقیت تغییر کرد' : 'قفل ۴ رقمی فعال شد');
    }
    function removeAppPin() {
      const saved = localStorage.getItem(PIN_HASH_KEY);
      if (!saved) return;
      openJibInputSheet({
        title: 'حذف قفل ورود',
        subtitle: 'برای حذف قفل، رمز ۴ رقمی فعلی را وارد کن:',
        placeholder: '••••',
        isPin: true,
        confirmText: 'حذف قفل',
        onConfirm: async function(cur) {
          const clean = normFa(cur || '').replace(/[^\d]/g, '');
          if (clean.length !== 4 || (await hashPin(clean)) !== saved) return showToast('رمز فعلی اشتباه است');
          try { localStorage.removeItem(PIN_HASH_KEY); } catch (e) {}
          updatePinSettingsUI();
          showToast('قفل ورود غیرفعال شد');
        }
      });
    }
    function openSettingsSheet(tab) {
      document.getElementById('cfgApiUrl').value = config.apiUrl || '';
      document.getElementById('cfgSecretKey').value = config.secretKey || '';
      updatePinSettingsUI();
      document.getElementById('queueStatusInfo').textContent = offlineQueue.length
        ? toFa(offlineQueue.length) + ' تغییر در صف همگام‌سازی منتظر ارسال است.'
        : 'همه تغییرات همگام هستند (صف آفلاین خالی است).';
      renderDeadLetterBox();
      populateGeneralSettingsUI();
      updateThemeBtn();
      if (typeof updateJobPresetUI === 'function') updateJobPresetUI();
      setSettingsTab(tab || 'gen');
      renderPresetsManage();
      renderFixedBillsManage();
      openSheet('settingsSheet');
      requestAnimationFrame(() => requestAnimationFrame(() => syncSegmentedGlass(document.getElementById('settingsTabGrid'))));
    }

    function renderDeadLetterBox() {
      const box = document.getElementById('deadLetterBox');
      if (!deadLetterQueue.length) { box.style.display = 'none'; return; }
      box.style.display = 'block';
      box.innerHTML = '<div class="row-card" style="border-color:var(--danger);">' +
        '<div style="font-size:12px;font-weight:800;color:var(--danger);margin-bottom:6px;">صف خطا (' + toFa(deadLetterQueue.length) + ' مورد ناموفق)</div>' +
        deadLetterQueue.map(d => '<div class="row-sub">• ' + escapeHtml(d.action) + ': ' + escapeHtml(d.error) + '</div>').join('') +
        '<div class="btn-row" style="margin-top:8px;">' +
          '<button type="button" class="btn btn-soft btn-sm" onclick="retryDeadLetters()">تلاش مجدد</button>' +
          '<button type="button" class="btn btn-danger-soft btn-sm" onclick="clearDeadLetters()">پاک کردن</button>' +
        '</div></div>';
    }
    function retryDeadLetters() {
      offlineQueue = offlineQueue.concat(deadLetterQueue.map(d => ({ id: genId('op'), action: d.action, payload: d.payload, createdAt: Date.now() })));
      deadLetterQueue = [];
      rebuildState(); renderAll();
      saveStorage(); renderDeadLetterBox(); scheduleFlush();
    }
    function clearDeadLetters() { deadLetterQueue = []; saveStorage(); renderDeadLetterBox(); updateSyncUI('', 'آماده'); }

    function setSettingsTab(tab) {
      let tName = tab || 'look';
      if (tName === 'gen') tName = 'look';
      if (tName === 'bills') tName = 'presets';
      const map = [
        ['look', 'segSetLook', 'settingsLookPane'],
        ['model', 'segSetModel', 'settingsModelPane'],
        ['salary', 'segSetSalary', 'settingsSalaryPane'],
        ['presets', 'segSetPresets', 'settingsPresetsPane'],
        ['api', 'segSetApi', 'settingsApiPane']
      ];
      map.forEach(([k, btnId, paneId]) => {
        const b = document.getElementById(btnId);
        const p = document.getElementById(paneId);
        if (b) b.classList.toggle('active', tName === k);
        if (p) p.style.display = tName === k ? 'block' : 'none';
      });
      requestAnimationFrame(() => syncSegmentedGlass(document.getElementById('settingsTabGrid')));
      if (tName === 'model' && typeof syncAllSegmentedGlass === 'function') {
        requestAnimationFrame(() => syncAllSegmentedGlass(document.getElementById('settingsModelPane')));
      }
    }

    async function saveApiConfig(e) {
      e.preventDefault();
      const wasEmpty = !config.apiUrl;
      const newUrl = document.getElementById('cfgApiUrl').value.trim();
      if (newUrl && !/^https:\/\//i.test(newUrl)) return showToast('آدرس اتصال باید با https:// شروع شود');
      const newKey = document.getElementById('cfgSecretKey').value.trim();


      // محافظت از داده‌های محلی هنگام اولین اتصال به سرور
      if (wasEmpty && newUrl && (state.transactions.length > 0 || state.payments.length > 0 || state.workItems.length > 1)) {
        if (!confirm('داده‌های محلی فعلی ممکن است با اطلاعات داخل گوگل شیت جایگزین شوند. آیا مطمئنی که می‌خواهی همگام‌سازی از شیت انجام شود؟')) {
          return;
        }
      }

      config.apiUrl = newUrl;
      config.secretKey = newKey;


      saveStorage();
      closeSheet('settingsSheet');
      showToast('تنظیمات ذخیره شد');
      syncNow(true);
    }

    // ==================== Event Delegation (ضدباگ برای نام‌های شامل " یا ') ====================
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const id = btn.dataset.id || '';
      if (act === 'openClient') { if (Date.now() < (window._clientSuppressClickUntil || 0)) return; openClientDetail(id); }
      else if (act === 'editAcc') { e.stopPropagation(); openEditAccountById(id); }
      else if (act === 'cardExp') { e.stopPropagation(); quickCardExpenseById(id); }
      else if (act === 'cardTr') { e.stopPropagation(); quickCardTransferById(id); }
      else if (act === 'moveCardPrev') { e.stopPropagation(); moveCardOrder(id, -1); }
      else if (act === 'moveCardNext') { e.stopPropagation(); moveCardOrder(id, 1); }
      else if (act === 'deliverWork') { e.stopPropagation(); handleQuickDeliver(id); }
      else if (act === 'editWork') { e.stopPropagation(); openEditWork(id); }
      else if (act === 'delWork') { e.stopPropagation(); handleDeleteWork(id); }
      else if (act === 'editPay') { e.stopPropagation(); openEditPayment(id); }
      else if (act === 'delPay') { e.stopPropagation(); handleDeletePayment(id); }
      else if (act === 'editTx') { e.stopPropagation(); openEditTx(id); }
      else if (act === 'delTx') { e.stopPropagation(); handleDeleteTx(id); }
    });

    // ==================== سن‌بندی طلب (Receivables Aging) و مهلت تحویل ====================
    function computeClientAgingDays(client) {
      if (!client || client.balance <= 0) return 0;
      const billedWorks = state.workItems
        .filter(w => w.client === client.name && (w.status === 'تحویل شده' || w.status === 'انجام شده') && w.date)
        .sort((a, b) => jalaliToApproxDays(a.date) - jalaliToApproxDays(b.date));
      if (!billedWorks.length) return 0;
      // قدیمی‌ترین کار تحویلیِ هنوز تسویه‌نشده
      let paidLeft = client.paidTotal;
      let oldestUnpaidDate = billedWorks[billedWorks.length - 1].date;
      for (let i = 0; i < billedWorks.length; i++) {
        if (paidLeft >= billedWorks[i].amount) {
          paidLeft -= billedWorks[i].amount;
        } else {
          oldestUnpaidDate = billedWorks[i].date;
          break;
        }
      }
      const diff = jalaliToApproxDays(todayJalali()) - jalaliToApproxDays(oldestUnpaidDate);
      return Math.max(0, diff);
    }

    function agingBadgeHtml(days) {
      if (days <= 0) return '';
      if (days <= 7) return '<span class="badge badge-even">' + toFa(days) + ' روز</span>';
      if (days <= 30) return '<span class="badge badge-warn">' + toFa(days) + ' روز تاخیر</span>';
      return '<span class="badge badge-debt">+' + toFa(days) + ' روز معوق</span>';
    }

    function isWorkOverdue(w) {
      if (!w.dueDate || w.status === 'تحویل شده' || w.status === 'انجام شده' || w.status === 'لغو شده') return false;
      return jalaliToApproxDays(w.dueDate) < jalaliToApproxDays(todayJalali());
    }

    // ==================== پرونده کارفرما + پکیج ماهانه + تحویل یک‌جای ادیت‌ها ====================
    function openClientDetail(clientId) {
      activeClientId = clientId;
      cdWorkFilter = 'all';
      cdSelectMode = false;
      cdSelectedWorkIds.clear();
      setCdTab('works');
      toggleCdMoreMenu(false);
      renderClientDetail();
      openSheet('clientDetailSheet');
    }

    function setCdTab(tab) {
      document.getElementById('cdTabWorks').classList.toggle('active', tab === 'works');
      document.getElementById('cdTabPays').classList.toggle('active', tab === 'pays');
      document.getElementById('cdWorksList').style.display = tab === 'works' ? 'block' : 'none';
      const _cdFb = document.getElementById('cdWorkFilterBar');
      if (_cdFb) _cdFb.style.display = tab === 'works' ? 'flex' : 'none';
      const _cdSb = document.getElementById('cdSelectBar');
      if (_cdSb) _cdSb.style.display = (tab === 'works' && cdSelectMode) ? 'block' : 'none';
      document.getElementById('cdPaysList').style.display = tab === 'pays' ? 'block' : 'none';
      syncSegForBtn(document.getElementById(tab === 'pays' ? 'cdTabPays' : 'cdTabWorks'), true);
    }

    // ==================== v63.2: نام صاحب کارت + بایگانی کارها + فاکتور/تسویه انتخابی ====================
    const CARD_HOLDERS_KEY = 'jib_card_holders_v1';
    const DEFAULT_HOLDER_KEY = 'jib_default_card_holder_v1';
    const CARD_DAILY_KEY = 'jib_card_daily_v1';
    const INV_HOLDER_KEY = 'jib_inv_card_holder_v1';
    const ARCHIVED_WORKS_KEY = 'jib_archived_works_v1';
    function getDefaultCardHolder() {
      try { return (localStorage.getItem(DEFAULT_HOLDER_KEY) || '').trim(); } catch (e) { return ''; }
    }
    function setDefaultCardHolder(name) {
      const v = (name || '').trim();
      try { if (v) localStorage.setItem(DEFAULT_HOLDER_KEY, v); else localStorage.removeItem(DEFAULT_HOLDER_KEY); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getCardHoldersMap() {
      try { const o = JSON.parse(localStorage.getItem(CARD_HOLDERS_KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
    }
    function getEffectiveCardHolder(cardName) {
      const m = getCardHoldersMap();
      if (cardName && m[cardName]) return m[cardName];
      return getDefaultCardHolder();
    }
    function setCardHolderName(cardName, holder) {
      if (!cardName) return;
      const m = getCardHoldersMap();
      if (holder) m[cardName] = holder; else delete m[cardName];
      try { localStorage.setItem(CARD_HOLDERS_KEY, JSON.stringify(m)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function applyDefaultCardHolderToAll() {
      const inp = document.getElementById('cfgDefaultCardHolder');
      const v = (inp ? inp.value : getDefaultCardHolder()).trim();
      setDefaultCardHolder(v);
      const m = getCardHoldersMap();
      (state.accounts || []).filter(a => !a.archived).forEach(a => {
        if (v) m[a.name] = v;
        else delete m[a.name];
      });
      try { localStorage.setItem(CARD_HOLDERS_KEY, JSON.stringify(m)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      showToast(v ? ('نام صاحب کارت «' + v + '» برای همه کارت‌ها اعمال شد') : 'نام صاحب کارت پیش‌فرض پاک شد');
    }
    function getCardDailyMap() {
      try { const o = JSON.parse(localStorage.getItem(CARD_DAILY_KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
    }
    function isCardSavingsLike(acc) {
      if (!acc) return false;
      const t = String(acc.type || '');
      const n = String(acc.name || '');
      return t.includes('پس‌انداز') || t.includes('پس انداز') || /پس[‌\s]*انداز|سرمایه|ارزی|طلا/.test(n);
    }
    function isCardIncludedInDaily(acc) {
      if (!acc || acc.archived) return false;
      const m = getCardDailyMap();
      if (Object.prototype.hasOwnProperty.call(m, acc.name)) return !!m[acc.name];
      return !isCardSavingsLike(acc);
    }
    function setCardIncludedInDaily(cardName, flag) {
      if (!cardName) return;
      const m = getCardDailyMap();
      m[cardName] = !!flag;
      try { localStorage.setItem(CARD_DAILY_KEY, JSON.stringify(m)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getSpendableBaseBalance() {
      return (state.accounts || [])
        .filter(a => !a.archived && isCardIncludedInDaily(a))
        .reduce((s, a) => s + (Number(a.currentBalance) || 0), 0);
    }
    const CLIENT_WORK_MODELS_KEY = 'jib_client_work_models_v1';
    function getClientWorkModelsMap() {
      try { const o = JSON.parse(localStorage.getItem(CLIENT_WORK_MODELS_KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
    }
    function setClientWorkModel(clientName, model) {
      const cn = normFa(clientName || '');
      if (!cn) return;
      const m = getClientWorkModelsMap();
      const v = String(model || '').trim();
      if (v && v !== 'content') m[cn] = v; else delete m[cn];
      try { localStorage.setItem(CLIENT_WORK_MODELS_KEY, JSON.stringify(m)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getArchivedWorkSet() {
      return new Set(lsGetArrayCached(ARCHIVED_WORKS_KEY));
    }
    function isWorkArchived(id) { return getArchivedWorkSet().has(id); }
    function archiveWorkIds(ids) {
      const s = getArchivedWorkSet();
      (ids || []).forEach(id => { if (id) s.add(id); });
      lsSetArrayCached(ARCHIVED_WORKS_KEY, Array.from(s));
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function pruneArchivedWorkIds(ids) {
      const s = getArchivedWorkSet();
      let ch = false;
      (ids || []).forEach(id => { if (s.delete(id)) ch = true; });
      if (ch) {
        lsSetArrayCached(ARCHIVED_WORKS_KEY, Array.from(s));
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
      }
    }
    function unarchiveWorkId(id) {
      const s = getArchivedWorkSet();
      s.delete(id);
      lsSetArrayCached(ARCHIVED_WORKS_KEY, Array.from(s));
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      renderClientDetail(); renderWorks();
      showToast('از بایگانی خارج شد');
    }

    let cdWorkFilter = 'all';
    let cdSelectMode = false;
    let cdSelectedWorkIds = new Set();
    let activeInvoiceWorkIds = null;

    function toggleCdSelectMode(force) {
      cdSelectMode = force === undefined ? !cdSelectMode : !!force;
      cdSelectedWorkIds.clear();
      const m = document.getElementById('cdMoreMenu');
      if (m) m.classList.remove('open');
      renderClientDetail();
    }
    function toggleCdWorkSelect(id, ev) {
      if (ev) ev.stopPropagation();
      if (cdSelectedWorkIds.has(id)) cdSelectedWorkIds.delete(id);
      else cdSelectedWorkIds.add(id);
      updateCdSelectBar();
    }
    function updateCdSelectBar() {
      const bar = document.getElementById('cdSelectBar');
      if (!bar) return;
      bar.style.display = cdSelectMode ? 'block' : 'none';
      const ids = Array.from(cdSelectedWorkIds);
      const sum = (state.workItems || []).filter(w => cdSelectedWorkIds.has(w.id)).reduce((s, w) => s + (Number(w.amount) || 0), 0);
      const cntEl = document.getElementById('cdSelCount');
      const sumEl = document.getElementById('cdSelSum');
      if (cntEl) cntEl.textContent = toFa(ids.length) + ' مورد انتخاب شده';
      if (sumEl) sumEl.textContent = maskAmt(fmt(sum)) + ' تومان';
    }
    function openSelectedWorksInvoice() {
      const ids = Array.from(cdSelectedWorkIds);
      if (!ids.length) return showToast('اول حداقل یک کار را انتخاب کن');
      activeInvoiceWorkIds = ids;
      openInvoiceModal(activeClientId, ids);
    }
    function settleSelectedWorks() {
      const ids = Array.from(cdSelectedWorkIds);
      if (!ids.length) return showToast('اول حداقل یک کار را انتخاب کن');
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const items = (state.workItems || []).filter(w => cdSelectedWorkIds.has(w.id));
      const sum = items.reduce((s, w) => s + (Number(w.amount) || 0), 0);
      const note = 'تسویه ' + toFa(items.length) + ' مورد: ' + items.slice(0, 3).map(w => w.title).join('، ') + (items.length > 3 ? ' و...' : '');
      toggleCdSelectMode(false);
      quickPayFor(activeClientId);
      setMoneyInput('pAmount', sum);
      const pn = document.getElementById('pNotes'); if (pn) pn.value = note;
      showToast('فرم تسویه برای ' + toFa(items.length) + ' کار آماده شد');
    }
    function archiveSelectedWorks() {
      const ids = Array.from(cdSelectedWorkIds);
      if (!ids.length) return showToast('اول حداقل یک کار را انتخاب کن');
      archiveWorkIds(ids);
      toggleCdSelectMode(false);
      renderWorks();
      showToast(toFa(ids.length) + ' کار بایگانی شد');
    }
    function archiveSettledClientWorks() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const doneIds = (state.workItems || []).filter(w => w.client === c.name && isWorkDone(w) && !isWorkArchived(w.id)).map(w => w.id);
      if (!doneIds.length) return showToast('کارِ تحویل‌شده‌ای برای بایگانی وجود ندارد');
      if (c.balance > 0 && !confirm('این کارفرما هنوز ' + fmt(c.balance) + ' تومان مانده دارد. مطمئنی کارهای تحویل‌شده بایگانی شوند؟')) return;
      archiveWorkIds(doneIds);
      const m = document.getElementById('cdMoreMenu'); if (m) m.classList.remove('open');
      renderClientDetail(); renderWorks();
      showToast(toFa(doneIds.length) + ' کار تحویل‌شده بایگانی شد');
    }
    function setCdWorkFilter(f) {
      cdWorkFilter = f || 'all';
      renderClientDetail();
    }
    function renderClientDetail() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) { closeSheet('clientDetailSheet'); return; }
      document.getElementById('cdTitle').textContent = c.name;
      const _noteEl = document.getElementById('cdQuickNote'); if (_noteEl) _noteEl.value = getClientNote(c.name);
      const col = c.balance > 0 ? 'var(--danger)' : (c.balance < 0 ? 'var(--success)' : 'var(--text)');
      const lbl = c.balance > 0 ? 'مانده قابل دریافت:' : (c.balance < 0 ? 'اعتبار بستانکار:' : 'وضعیت:');
      const prof = (state.clientProfiles || {})[c.name] || {};
      const curM = monthKeyFromDate(todayJalali());
      const monthUnits = state.workItems.filter(w => w.client === c.name && isWorkUnit(w) && !isWorkCanceled(w) && monthKeyFromDate(w.date) === curM);
      const monthVids = monthUnits.reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const pkgBadge = prof.monthlyPackageQuota > 0
        ? '<div class="row-sub" style="margin-bottom:8px;color:' + (monthVids > prof.monthlyPackageQuota ? 'var(--warn)' : 'var(--primary)') + ';font-weight:700;">پکیج این ماه: ' + toFa(monthVids) + ' از ' + toFa(prof.monthlyPackageQuota) + ' ' + workUnitWord(monthUnits) + (monthVids > prof.monthlyPackageQuota ? ' (بیش از سقف پکیج!)' : '') + '</div>'
        : '';

      const clientPaidTotal = (state.payments || []).filter(p => p.client === c.name).reduce((s, p) => s + (Number(p.amount) || 0), 0);
      const clientExpTotal = (state.transactions || []).filter(t => t.type === 'هزینه' && t.client === c.name).reduce((s, t) => s + (Number(t.amount) || 0), 0);
      const clientNetProfit = clientPaidTotal - clientExpTotal;
      const safeCName = escJsAttr(c.name);
      const profitStrip =
        '<div class="client-profit-strip">' +
          '<div class="cp-stats">' +
            '<span>دریافتی: <strong>' + maskAmt(fmtCompact(clientPaidTotal)) + '</strong></span>' +
            '<span>هزینه پروژه: <strong style="color:var(--danger);">' + maskAmt(fmtCompact(clientExpTotal)) + '</strong></span>' +
            '<span>سود خالص: <strong style="color:' + (clientNetProfit >= 0 ? 'var(--success)' : 'var(--danger)') + ';">' + maskAmt(fmtCompact(clientNetProfit)) + '</strong></span>' +
          '</div>' +
          '<button type="button" class="mini-btn" onclick="openClientProjectExpense(\'' + safeCName + '\')">+ هزینه پروژه</button>' +
        '</div>';

      document.getElementById('cdSummary').innerHTML =
        pkgBadge +
        profitStrip +
        '<div class="balance-strip">' +
          '<span style="font-size:12.5px;color:var(--muted);font-weight:700;">' + lbl + '</span>' +
          '<strong style="font-size:17px;color:' + col + ';">' + (c.balance === 0 ? 'تسویه کامل' : maskAmt(fmt(c.balance)) + ' تومان') + '</strong>' +
        '</div>' +
        '<div class="meta-grid">' +
          '<div>تحویلی: <strong>' + toFa(c.deliveredCount) + '</strong></div>' +
          '<div>باقی‌مانده: <strong>' + toFa(c.pendingCount) + '</strong></div>' +
          '<div>جمع کارکرد: <strong style="color:var(--success);">' + maskAmt(fmt(c.billedTotal || 0)) + '</strong></div>' +
          '<div>جمع واریزی: <strong>' + maskAmt(fmt(c.paidTotal || 0)) + '</strong></div>' +
        '</div>';

      const wsAllRaw = state.workItems.filter(w => w.client === c.name);
      const wsAll = cdWorkFilter === 'archived' ? wsAllRaw.filter(w => isWorkArchived(w.id)) : wsAllRaw.filter(w => !isWorkArchived(w.id));
      const readyWs = wsAllRaw.filter(w => !isWorkArchived(w.id) && isWorkReadyToDeliver(w));
      const editingCount = readyWs.length;
      const bulkBtn = document.getElementById('cdBulkDeliverBtn');
      bulkBtn.style.display = editingCount > 0 ? 'block' : 'none';
      bulkBtn.textContent = editingCount === 1 ? 'تحویل کار آماده (۱)' : ('تحویل همه کارهای آماده (' + toFa(editingCount) + ')');

      let ws = wsAll.slice();
      if (cdWorkFilter === 'open') ws = ws.filter(isWorkOpen);
      else if (cdWorkFilter === 'done') ws = ws.filter(isWorkDone);
      else if (cdWorkFilter && cdWorkFilter !== 'all' && cdWorkFilter !== 'archived') ws = ws.filter(w => w.status === cdWorkFilter);
      ws.sort((a, b) => {
        const aDone = isWorkDone(a) || isWorkCanceled(a) ? 1 : 0;
        const bDone = isWorkDone(b) || isWorkCanceled(b) ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        if (!aDone) {
          const aDue = a.dueDate ? daysUntilJalali(a.dueDate) : 999999;
          const bDue = b.dueDate ? daysUntilJalali(b.dueDate) : 999999;
          if (aDue !== bDue) return aDue - bDue;
        }
        return (b.date || '').localeCompare(a.date || '');
      });
      const fBar = document.getElementById('cdWorkFilterBar');
      if (fBar) {
        fBar.style.display = document.getElementById('cdWorksList').style.display === 'none' ? 'none' : 'flex';
        fBar.querySelectorAll('.cd-fchip').forEach(btn => btn.classList.toggle('active', btn.dataset.f === cdWorkFilter));
      }

      updateCdSelectBar();
      document.getElementById('cdWorksList').innerHTML = ws.length
        ? ws.map(w => {
            const card = renderWorkCardHtml(w);
            if (cdSelectMode) {
              const chk = '<label style="display:flex;align-items:center;margin-bottom:4px;font-size:11.5px;color:var(--primary);cursor:pointer;"><input type="checkbox" class="work-sel-chk"' + (cdSelectedWorkIds.has(w.id) ? ' checked' : '') + ' onchange="toggleCdWorkSelect(\'' + escJsAttr(w.id) + '\', event)"  />انتخاب این مورد (' + maskAmt(fmt(w.amount)) + ' ت)</label>';
              return '<div style="margin-bottom:6px;">' + chk + card + '</div>';
            }
            if (cdWorkFilter === 'archived') {
              return '<div>' + card + '<div style="text-align:left;margin:-4px 0 8px;"><button type="button" class="mini-btn" onclick="unarchiveWorkId(\'' + escJsAttr(w.id) + '\')" >بازگردانی از بایگانی</button></div></div>';
            }
            return card;
          }).join('')
        : '<div class="empty-state">' + (wsAllRaw.length ? 'کاری با این فیلتر پیدا نشد.' : ('هنوز کاری برای این ' + escapeHtml(L('org')) + ' ثبت نشده است.')) + '</div>';

      const ps = state.payments.filter(p => p.client === c.name);
      document.getElementById('cdPaysList').innerHTML = ps.length
        ? ps.map(p => (
            '<div class="row-card">' +
              '<div class="row-top">' +
                '<div>' +
                  '<p class="row-title">+' + maskAmt(fmt(p.amount) + ' تومان') + '</p>' +
                  '<div class="row-sub">' + toFa(escapeHtml(p.date)) + (p.toAccount ? '، ' + escapeHtml(p.toAccount) : '') + '</div>' +
                  (p.notes ? '<div class="row-sub">' + escapeHtml(p.notes) + '</div>' : '') +
                '</div>' +
                '<div style="display:flex;gap:5px;">' +
                  '<button class="mini-btn" data-act="editPay" data-id="' + escapeHtml(p.id) + '">ویرایش</button>' +
                  '<button class="mini-btn del" data-act="delPay" data-id="' + escapeHtml(p.id) + '">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          )).join('')
        : '<div class="empty-state">هنوز واریزی برای این ' + escapeHtml(L('org')) + ' ثبت نشده است.</div>';
    }

    function openClientProfileModal() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const prof = (state.clientProfiles || {})[c.name] || {};
      document.getElementById('cpTitle').textContent = 'تعرفه و پکیج «' + c.name + '»';
      setMoneyInput('cpVidRate', prof.defaultVideoRate || 0);
      setMoneyInput('cpHourRate', prof.defaultShootHourRate || 0);
      document.getElementById('cpVidCount').value = prof.defaultVideoCount || 4;
      document.getElementById('cpQuota').value = prof.monthlyPackageQuota || 0;
      document.getElementById('cpPrefix').value = prof.defaultVideoPrefix || 'ریلز';
      const wmEl = document.getElementById('cpWorkModel');
      if (wmEl) wmEl.value = prof.workModel || getClientWorkModelsMap()[c.name] || 'content';
      openSheet('clientProfileSheet');
    }

    function submitClientProfile(e) {
      e.preventDefault();
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const payload = {
        clientName: c.name,
        defaultVideoRate: parseNum(document.getElementById('cpVidRate').value),
        defaultShootHourRate: parseNum(document.getElementById('cpHourRate').value),
        defaultVideoCount: parseNum(document.getElementById('cpVidCount').value) || 4,
        monthlyPackageQuota: parseNum(document.getElementById('cpQuota').value) || 0,
        defaultVideoPrefix: document.getElementById('cpPrefix').value.trim() || 'ریلز',
        workModel: (document.getElementById('cpWorkModel') || {}).value || 'content'
      };
      setClientWorkModel(c.name, payload.workModel);
      closeSheet('clientProfileSheet');
      enqueueOp('saveClientProfile', payload, 'تعرفه اختصاصی کارفرما ذخیره شد');
    }

    function bulkDeliverCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const ready = state.workItems.filter(w => w.client === c.name && isWorkReadyToDeliver(w));
      const ids = ready.map(w => w.id);
      if (!ids.length) return;
      enqueueOp('bulkDeliverClientEditing', { ids: ids }, toFa(ids.length) + ' ' + workUnitWord(ready) + ' به وضعیت تحویل‌شده تغییر کرد');
    }

    function promptRenameCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      openJibInputSheet({
        title: 'تغییر نام کارفرما',
        value: c.name,
        placeholder: 'نام جدید کارفرما',
        onConfirm: function(nn) {
          if (!nn || !normFa(nn) || normFa(nn) === c.name) return;
          const newName = normFa(nn);
          if (state.clients.some(x => x.id !== c.id && x.name === newName)) return showToast('کارفرمایی با این نام از قبل وجود دارد');
          const oldName = c.name;
          enqueueOp('renameClient', { id: c.id, newName: newName }, 'نام کارفرما بروزرسانی شد');
          const cNotes = getClientNotesMap();
          if (Object.prototype.hasOwnProperty.call(cNotes, oldName)) { cNotes[newName] = cNotes[oldName]; delete cNotes[oldName]; try { localStorage.setItem(CNOTES_KEY, JSON.stringify(cNotes)); } catch (e) {} queueCloudExtrasSync('clientNotes', cNotes); }
          const wmMap = getClientWorkModelsMap();
          if (Object.prototype.hasOwnProperty.call(wmMap, oldName)) { wmMap[newName] = wmMap[oldName]; delete wmMap[oldName]; try { localStorage.setItem(CLIENT_WORK_MODELS_KEY, JSON.stringify(wmMap)); } catch (e) {} queueCloudExtrasSync('appExtras', getAppExtrasObj()); }
        }
      });
    }

    function handleDeleteCurrentClient() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      const nW = state.workItems.filter(w => w.client === c.name).length;
      const nP = state.payments.filter(x => x.client === c.name).length;
      const nT = state.transactions.filter(t => t.client === c.name).length;
      const hasData = nW + nP + nT > 0;
      const msg = 'کارفرمای «' + c.name + '» حذف شود؟' + (hasData
        ? ('\n\nهمراه آن پاک می‌شود: ' + toFa(nW) + ' کار، ' + toFa(nP) + ' دریافتی و ' + toFa(nT) + ' تراکنش مرتبط (موجودی کارت‌ها هم اصلاح می‌شود).\nاین کار برگشت‌پذیر نیست.')
        : '');
      if (!confirm(msg)) return;
      closeSheet('clientDetailSheet');
      // حذف سوابق با همان عملیات‌های استاندارد تا سرور هم دقیقاً همین را اعمال کند (بدون داده یتیم)
      const wIds = state.workItems.filter(w => w.client === c.name).map(w => w.id);
      const pIds = state.payments.filter(x => x.client === c.name).map(x => x.id);
      const gone = new Set();
      state.transactions.forEach(t => { if (t.refId && (wIds.includes(t.refId) || pIds.includes(t.refId))) gone.add(t.id); });
      const tIds = state.transactions.filter(t => t.client === c.name && !gone.has(t.id)).map(t => t.id);
      wIds.forEach(id => enqueueOp('deleteWorkItem', { id: id }, ''));
      clearReminderWorkLinks(wIds);
      pIds.forEach(id => enqueueOp('deletePayment', { id: id }, ''));
      tIds.forEach(id => enqueueOp('deleteTransaction', { id: id }, ''));
      setClientWorkModel(c.name, '');
      if (typeof cleanupClientV55Data === 'function') cleanupClientV55Data(c.id, wIds, pIds);
      enqueueOp('deleteClient', { id: c.id }, hasData ? 'کارفرما و همه سوابقش حذف شد' : 'کارفرما حذف شد');
    }

    // ==================== بوم فاکتور گرافیکی (بدون همپوشانی + فونت بارگذاری‌شده + مانده قبل) ====================
    function generateAutoInvoiceNumber() {
      const ym = monthKeyFromDate(todayJalali()).replace('/', '') || '140509';
      let seq = 1;
      try { seq = (Number(localStorage.getItem('cutkif_inv_seq_' + ym)) || 0) + 1; } catch (e) {}
      return 'JIB-' + ym + '-' + String(seq).padStart(2, '0');
    }

    function openInvoiceModal(clientId, selectedIds) {
      activeInvoiceClientId = clientId;
      activeInvoiceWorkIds = (Array.isArray(selectedIds) && selectedIds.length) ? selectedIds.slice() : null;
      const c = state.clients.find(x => x.id === clientId);
      if (!c) return;
      document.getElementById('invNumber').value = generateAutoInvoiceNumber();

      const mSet = new Set();
      const curM = monthKeyFromDate(todayJalali());
      if (curM) mSet.add(curM);
      state.workItems.filter(w => w.client === c.name).forEach(w => { const mk = monthKeyFromDate(w.date); if (mk) mSet.add(mk); });
      state.payments.filter(p => p.client === c.name).forEach(p => { const mk = monthKeyFromDate(p.date); if (mk) mSet.add(mk); });
      const months = Array.from(mSet).sort().reverse();
      document.getElementById('invPeriod').innerHTML =
        (activeInvoiceWorkIds ? ('<option value="__sel__" selected>فاکتور انتخابی (' + toFa(activeInvoiceWorkIds.length) + ' مورد)</option>') : '') +
        '<option value="">کل حساب (از ابتدا)</option>' +
        months.map(m => '<option value="' + m + '">فقط ' + formatMonthLabel(m) + '</option>').join('');
      if (activeInvoiceWorkIds) document.getElementById('invPeriod').value = '__sel__';

      const cardsWithNum = state.accounts.filter(a => !a.archived && a.type !== 'باکس بلو' && a.cardNumber);
      document.getElementById('invSavedCardSelect').innerHTML = cardsWithNum.length
        ? cardsWithNum.map(a => '<option value="' + escapeHtml(a.cardNumber + ' (' + a.name + ')') + '">' + escapeHtml(a.name + ' — ' + a.cardNumber) + '</option>').join('')
        : '<option value="">هنوز شماره کارتی ثبت نکردی (از ویرایش کارت وارد کن)</option>';

      try { document.getElementById('invCardManual').value = localStorage.getItem(INV_CARD_KEY) || ''; } catch (e) {}
      const hInp = document.getElementById('invCardHolder');
      if (hInp) { try { hInp.value = localStorage.getItem(INV_HOLDER_KEY) || ''; } catch (e) {} }
      setInvCardMode(cardsWithNum.length ? 'saved' : 'none');
      if (cardsWithNum.length) syncInvCardHolderFromSaved();
      openSheet('invoiceSheet');
    }

    function syncInvCardHolderFromSaved() {
      const sv = (document.getElementById('invSavedCardSelect') || {}).value || '';
      const m = sv.match(/\(([^)]+)\)\s*$/);
      const cardName = m ? m[1] : '';
      const savedHolder = cardName ? getEffectiveCardHolder(cardName) : getDefaultCardHolder();
      const hInp = document.getElementById('invCardHolder');
      if (hInp) hInp.value = savedHolder;
    }
    function saveInvCardHolder() {
      const hInp = document.getElementById('invCardHolder');
      if (hInp) { try { localStorage.setItem(INV_HOLDER_KEY, hInp.value.trim()); } catch (e) {} }
      renderInvoiceCanvas();
    }
    function setInvCardMode(mode) {
      document.getElementById('invCardMode').value = mode;
      document.querySelectorAll('#invCardModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === mode));
      document.getElementById('invSavedCardSelect').style.display = mode === 'saved' ? 'block' : 'none';
      document.getElementById('invCardManual').style.display = mode === 'manual' ? 'block' : 'none';
      const hInp = document.getElementById('invCardHolder');
      if (hInp) hInp.style.display = mode === 'none' ? 'none' : 'block';
      if (mode === 'saved') syncInvCardHolderFromSaved();
      renderInvoiceCanvas();
    }

    function saveInvoiceCardNote() {
      try { localStorage.setItem(INV_CARD_KEY, document.getElementById('invCardManual').value); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      renderInvoiceCanvas();
    }

    function truncateToWidth(ctx, text, maxW) {
      if (ctx.measureText(text).width <= maxW) return text;
      let t = text;
      while (t.length > 3 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
      return t + '…';
    }

    function formatCardNoteLtr(raw) {
      const s = String(raw || '').trim();
      const en = toEn(s);
      return en.replace(/(\d{4})[-\s]?(\d{4})[-\s]?(\d{4})[-\s]?(\d{4})/g, function(_, g1, g2, g3, g4) {
        return '\u2066' + toFa(g1) + '\u200E-\u200E' + toFa(g2) + '\u200E-\u200E' + toFa(g3) + '\u200E-\u200E' + toFa(g4) + '\u2069';
      }).replace(/[0-9]/g, d => toFa(d));
    }
    async function renderInvoiceCanvas() {
      const c = state.clients.find(x => x.id === activeInvoiceClientId);
      if (!c) return;

      // انتظار برای بارگذاری کامل وزن‌های فونت وزیرمتن پیش از رسم روی Canvas
      if (document.fonts && document.fonts.load) {
        try {
          await Promise.all([400, 500, 600, 700, 800].map(w => document.fonts.load(w + ' 24px Vazirmatn', 'آب۱۲۳')));
        } catch (e) {}
      }

      const period = document.getElementById('invPeriod').value;
      const invNum = document.getElementById('invNumber').value.trim() || 'JIB-140509-01';
      const showWorks = document.getElementById('invShowWorks').checked;
      const showPays = document.getElementById('invShowPays').checked;
      const showPend = document.getElementById('invShowPending').checked;
      const cardMode = document.getElementById('invCardMode').value;
      let cardNote = '';
      if (cardMode === 'saved') {
        const sv = document.getElementById('invSavedCardSelect').value;
        if (sv && !sv.includes('هنوز شماره کارتی')) cardNote = sv;
      } else if (cardMode === 'manual') {
        cardNote = document.getElementById('invCardManual').value.trim();
      }
      const cardHolder = ((document.getElementById('invCardHolder') || {}).value || '').trim();
      if (cardNote && cardHolder) cardNote += '  |  به نام: ' + cardHolder;

      const allWorks = state.workItems.filter(w => w.client === c.name).slice().reverse();
      const allPays = state.payments.filter(p => p.client === c.name).slice().reverse();

      let ws = allWorks, ps = allPays, priorBalance = 0;
      if (period !== '__sel__' && activeInvoiceWorkIds) activeInvoiceWorkIds = null;
      const isSelectiveInv = period === '__sel__' && Array.isArray(activeInvoiceWorkIds) && activeInvoiceWorkIds.length > 0;
      if (isSelectiveInv) {
        const selSet = new Set(activeInvoiceWorkIds);
        ws = allWorks.filter(w => selSet.has(w.id));
        ps = [];
        priorBalance = 0;
      } else if (period) {
        ws = allWorks.filter(w => monthKeyFromDate(w.date) === period);
        ps = allPays.filter(p => monthKeyFromDate(p.date) === period);
        const priorBilled = allWorks.filter(w => { const mk = monthKeyFromDate(w.date); return mk && mk < period && (w.status === 'تحویل شده' || w.status === 'انجام شده'); }).reduce((s, w) => s + w.amount, 0);
        const priorPaid = allPays.filter(p => { const mk = monthKeyFromDate(p.date); return mk && mk < period; }).reduce((s, p) => s + p.amount, 0);
        priorBalance = priorBilled - priorPaid;
      }

      const billed = isSelectiveInv ? ws.filter(w => !isWorkCanceled(w)) : ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده');
      const pend = isSelectiveInv ? [] : ws.filter(isWorkOpen);
      const periodBilledTotal = billed.reduce((s, w) => s + w.amount, 0);
      const periodPaidTotal = ps.reduce((s, p) => s + p.amount, 0);
      const finalTotalBalance = priorBalance + periodBilledTotal - periodPaidTotal;
      const deliveredVidCount = billed.filter(isWorkUnit).reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const deliveredUnitWord = workUnitWord(billed);
      const periodLabel = isSelectiveInv ? ('فاکتور انتخابی (' + toFa(billed.length) + ' مورد)') : (period ? formatMonthLabel(period) : 'کل حساب');

      const W = 1080;
      let H = period ? 535 : 495;
      if (showWorks) H += 80 + Math.max(billed.length, 1) * 66;
      if (showPays) H += 80 + Math.max(ps.length, 1) * 62;
      if (showPend && pend.length) H += 80 + pend.length * 56;
      if (cardNote) H += 96;
      H = Math.max(H, 720);

      const canvas = document.getElementById('invoiceCanvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.direction = 'rtl';

      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, W, H);

      const grad = ctx.createLinearGradient(0, 0, W, 220);
      grad.addColorStop(0, '#1E3A8A');
      grad.addColorStop(1, '#2563EB');
      ctx.fillStyle = grad;
      roundRect(ctx, 44, 44, W - 88, 210, 28);
      ctx.fill();

      // سمت راست هدر (RTL)
      ctx.direction = 'rtl';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'right';
      ctx.font = '800 38px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(truncateToWidth(ctx, 'صورت‌حساب ' + c.name, 620), W - 84, 114);

      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '500 23px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('دوره: ' + periodLabel + '   |   تاریخ صدور: ' + toFa(todayJalali()), W - 84, 160);
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      ctx.font = '500 21px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(faPluralHa(deliveredUnitWord) + ' تحویلی این دوره: ' + toFa(deliveredVidCount) + ' عدد', W - 84, 200);

      // سمت چپ هدر (LTR برای جلوگیری از وارونگی کد فاکتور)
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(getInvoiceBrandName(), 84, 114);
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.font = '600 20px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(invNum, 84, 154);

      ctx.direction = 'rtl';
      let y = 290;

      if (showWorks) {
        y = drawInvSectionTitle(ctx, 'کارهای انجام‌شده و تحویل‌شده', W, y);
        if (!billed.length) y = drawInvRow(ctx, 'موردی در این بازه ثبت نشده', '', '', W, y, true);
        else billed.forEach((w, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + w.title, w.type + '، ' + toFa(w.date), fmt(w.amount) + ' تومان', W, y, false); });
        y += 18;
      }

      if (showPays) {
        y = drawInvSectionTitle(ctx, 'واریزی‌های ثبت‌شده', W, y);
        if (!ps.length) y = drawInvRow(ctx, 'واریزی در این بازه ثبت نشده', '', '', W, y, true);
        else ps.forEach((p, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + (p.notes || 'واریزی'), toFa(p.date), '+' + fmt(p.amount) + ' تومان', W, y, false, '#34D399'); });
        y += 18;
      }

      if (showPend && pend.length) {
        y = drawInvSectionTitle(ctx, faPluralHa(workUnitWord(pend)) + ' در دست انجام (فعلاً خارج از جمع)', W, y);
        pend.forEach((w, idx) => { y = drawInvRow(ctx, toFa(idx + 1) + '. ' + w.title, w.status, '—', W, y, false, '#FBBF24'); });
        y += 18;
      }

      // باکس جمع‌بندی نهایی با نمایش «مانده از دوره‌های قبل» در فاکتور ماهانه
      const boxH = period ? 194 : 154;
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 3;
      roundRect(ctx, 44, y, W - 88, boxH, 24);
      ctx.fill();
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 23px Vazirmatn, Tahoma, sans-serif';
      let lineY = y + 52;
      if (period) {
        const priorTxt = priorBalance === 0 ? '۰ تومان' : (fmtSigned(priorBalance) + ' تومان');
        ctx.fillText('مانده از دوره‌های قبل: ' + priorTxt, W - 82, lineY);
        lineY += 42;
      }
      ctx.fillText('جمع کارکرد دوره: ' + fmt(periodBilledTotal) + ' تومان', W - 82, lineY);
      ctx.fillText('جمع واریزی دوره: ' + fmt(periodPaidTotal) + ' تومان', W - 82, lineY + 42);

      const finalLbl = finalTotalBalance > 0 ? 'مانده کل قابل پرداخت' : (finalTotalBalance < 0 ? 'اعتبار بستانکار شما' : 'وضعیت کل حساب');
      const finalVal = finalTotalBalance === 0 ? 'تسویه کامل' : (fmt(finalTotalBalance) + ' تومان');
      const finalCol = finalTotalBalance > 0 ? '#F87171' : '#34D399';

      ctx.textAlign = 'left';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 22px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(finalLbl, 82, y + 60);
      ctx.fillStyle = finalCol;
      ctx.font = '800 34px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(finalVal, 82, y + 114);

      y += boxH + 26;

      if (cardNote) {
        ctx.fillStyle = '#1E293B';
        roundRect(ctx, 44, y, W - 88, 68, 16);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 22px Vazirmatn, Tahoma, sans-serif';
        const safeCardNote = formatCardNoteLtr(cardNote);
        ctx.fillText(truncateToWidth(ctx, 'جهت واریز: ' + safeCardNote, W - 130), W / 2, y + 43);
      }

      document.getElementById('invoicePreviewImg').src = canvas.toDataURL('image/png');
    }

    function drawInvSectionTitle(ctx, title, W, y) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#3B82F6';
      ctx.font = '800 24px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(title, W - 54, y + 26);
      return y + 54;
    }

    /**
     * رسم سطر فاکتور با اندازه‌گیری دقیق عرض مبلغ برای جلوگیری ۱۰۰٪ از همپوشانی متن
     */
    function drawInvRow(ctx, title, sub, amountStr, W, y, muted, amtColor) {
      ctx.fillStyle = '#111827';
      roundRect(ctx, 44, y, W - 88, 56, 14);
      ctx.fill();

      let amtWidth = 0;
      if (amountStr) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'left';
        ctx.fillStyle = amtColor || '#F1F5F9';
        ctx.font = '700 22px Vazirmatn, Tahoma, sans-serif';
        amtWidth = ctx.measureText(amountStr).width + 32;
        ctx.fillText(amountStr, 70, y + 36);
      }

      const maxTitleW = (W - 140) - amtWidth;
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillStyle = muted ? '#64748B' : '#F1F5F9';
      ctx.font = '600 21px Vazirmatn, Tahoma, sans-serif';
      const fullText = title + (sub ? '  (' + sub + ')' : '');
      ctx.fillText(truncateToWidth(ctx, fullText, maxTitleW), W - 70, y + 36);
      return y + 64;
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function bumpInvoiceSeq() {
      const ym = monthKeyFromDate(todayJalali()).replace('/', '') || '140509';
      try { localStorage.setItem('cutkif_inv_seq_' + ym, String((Number(localStorage.getItem('cutkif_inv_seq_' + ym)) || 0) + 1)); } catch (e) {}
    }

    function shareOrDownloadInvoice(preferShare) {
      const canvas = document.getElementById('invoiceCanvas');
      const invNum = (document.getElementById('invNumber').value || 'JIB-01').replace(/[^a-zA-Z0-9\-]/g, '');
      const fileName = 'Jib-' + invNum + '.png';
      bumpInvoiceSeq();

      canvas.toBlob(async blob => {
        if (!blob) return;
        const file = new File([blob], fileName, { type: 'image/png' });
        if (preferShare && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: 'صورت‌حساب ' + getInvoiceBrandName() });
            showToast('فاکتور به اشتراک گذاشته شد');
            return;
          } catch (e) { if (e.name === 'AbortError') return; }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = fileName; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast('عکس فاکتور دانلود شد');
      }, 'image/png');
    }

    // ==================== تحویل یک‌لمسی + پیام یادآوری پرداخت ====================
    function handleQuickDeliver(workId) {
      const item = state.workItems.find(i => i.id === workId);
      if (!item) return;
      // اگر قیمت از قبل مشخص (> 0) است، تحویل مستقیم بدون مودال اضافه!
      if (item.amount > 0) {
        enqueueOp('updateWorkStatus', { id: item.id, newStatus: 'تحویل شده', finalAmount: item.amount }, 'ویدیو تحویل شد (' + fmt(item.amount) + ' تومان)');
        return;
      }
      document.getElementById('delWorkId').value = item.id;
      document.getElementById('delItemLabel').textContent = item.client + '، ' + item.title;
      setMoneyInput('delAmount', item.amount);
      document.getElementById('delPresetsBar').innerHTML = (state.presets || []).map(p =>
        '<button type="button" class="preset-pill" onclick="setMoneyInput(\'delAmount\',' + p.amount + ')">' +
          escapeHtml(p.label) + ' (' + fmt(p.amount) + ')' +
        '</button>'
      ).join('');
      openSheet('deliverSheet');
    }

    function confirmDeliver(e) {
      e.preventDefault();
      const id = document.getElementById('delWorkId').value;
      const finalAmount = parseNum(document.getElementById('delAmount').value);
      if (finalAmount <= 0 && !confirm('مبلغ وارد شده صفر است؛ آیا این ویدیو به‌صورت رایگان تحویل شود؟')) return;
      closeSheet('deliverSheet');
      enqueueOp('updateWorkStatus', { id: id, newStatus: 'تحویل شده', finalAmount: finalAmount }, 'ویدیو تحویل شد');
    }


    function copyText(text, toastMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(toastMsg));
      } else {
        openJibInputSheet({ title: 'کپی متن', value: text, confirmText: 'بستن', onConfirm: function() {} });
      }
    }

    
    // ==================== میان‌برهای فرم و پر کردن خودکار نرخ کارفرما ====================
    function applyClientDefaultsToBatch() {
      const name = document.getElementById('bClient').value;
      const prof = (state.clientProfiles || {})[name];
      if (!prof) return;
      if (prof.defaultVideoRate > 0) setMoneyInput('bVidPrice', prof.defaultVideoRate);
      if (prof.defaultVideoCount > 0) document.getElementById('bVidCount').value = prof.defaultVideoCount;
      if (prof.defaultVideoPrefix) document.getElementById('bVidPrefix').value = prof.defaultVideoPrefix;
      autoCalcShootFee();
    }

    function autoCalcShootFee() {
      const name = document.getElementById('bClient').value;
      const prof = (state.clientProfiles || {})[name];
      const hrs = parseNum(document.getElementById('bHours').value);
      if (prof && prof.defaultShootHourRate > 0 && hrs > 0) {
        setMoneyInput('bShootFee', Math.round(hrs * prof.defaultShootHourRate));
      }
    }

    function getNextVideoSeqForClient(clientName, prefix) {
      let maxN = 0;
      const re = /(\d+)\s*$/;
      state.workItems.filter(w => w.client === clientName && w.type === 'ویدیو').forEach(w => {
        const clean = normFa(w.title);
        if (!prefix || clean.includes(normFa(prefix))) {
          const m = clean.match(re);
          if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
        }
      });
      return maxN + 1;
    }

    function updateSettleBtn() {
      const name = document.getElementById('pClient').value;
      const c = state.clients.find(x => x.name === name);
      const btn = document.getElementById('fullSettleBtn');
      if (c && c.balance > 0 && !document.getElementById('pEditId').value) {
        btn.textContent = 'تسویه کامل (' + fmt(c.balance) + ')';
        btn.dataset.val = String(c.balance);
        btn.style.display = 'inline-block';
      } else btn.style.display = 'none';
    }
    function fillFullSettlement() { const v = Number(document.getElementById('fullSettleBtn').dataset.val) || 0; if (v > 0) setMoneyInput('pAmount', v); }

    function quickCardExpenseById(id) { const a = state.accounts.find(x => x.id === id); if (!a) return; openActionForm('tx'); setTxType('هزینه'); document.getElementById('txAccount').value = a.name; }
    function quickCardTransferById(id) { const a = state.accounts.find(x => x.id === id); if (!a) return; openActionForm('transfer'); document.getElementById('trFrom').value = a.name; }
    function quickWorkFor(clientId) {
      const c = state.clients.find(x => x.id === clientId);
      closeSheet('clientDetailSheet');
      openActionForm('work');
      if (c) {
        document.getElementById('wClient').value = c.name;
        const prof = (state.clientProfiles || {})[c.name] || {};
        if (prof.defaultVideoRate > 0 && !parseNum(document.getElementById('wAmount').value)) {
          setMoneyInput('wAmount', prof.defaultVideoRate);
        }
      }
    }
    function toggleCdMoreMenu(force) {
      const m = document.getElementById('cdMoreMenu');
      const btn = document.getElementById('cdMoreBtn');
      if (!m) return;
      const show = typeof force === 'boolean' ? force : !m.classList.contains('open');
      m.classList.toggle('open', show);
      if (btn) btn.textContent = show ? 'بستن منو ▴' : 'بیشتر ▾';
    }

    // ==================== تقویم کوچک ایرانی (Jalali Date Picker) ====================
    const JALALI_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    let dpTargetId = null, dpYear = 1405, dpMonth = 1;

    function isJalaliLeap(jy) {
      const a = jalaliToGregorian(jy, 12, 30);
      const b = jalaliToGregorian(jy + 1, 1, 1);
      return !(a[0] === b[0] && a[1] === b[1] && a[2] === b[2]);
    }
    function jalaliMonthDays(jy, jm) {
      if (jm <= 6) return 31;
      if (jm <= 11) return 30;
      return isJalaliLeap(jy) ? 30 : 29;
    }
    function jalaliToGregorian(jy, jm, jd) {
      let gy = jy <= 979 ? 621 : 1600;
      jy -= jy <= 979 ? 0 : 979;
      let days = (365 * jy) + Math.floor(jy / 33) * 8 + Math.floor(((jy % 33) + 3) / 4) + 78 + jd + (jm < 7 ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
      gy += 400 * Math.floor(days / 146097);
      days %= 146097;
      if (days > 36524) { gy += 100 * Math.floor(--days / 36524); days %= 36524; if (days >= 365) days++; }
      gy += 4 * Math.floor(days / 1461);
      days %= 1461;
      if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
      }
      let gd = days + 1;
      const sal_a = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      let gm = 0;
      for (gm = 1; gm <= 12; gm++) { if (gd <= sal_a[gm]) break; gd -= sal_a[gm]; }
      return [gy, gm, gd];
    }
    function parseJalaliParts(str) {
      const m = normFa(str || '').trim().match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
      if (!m) return null;
      return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
    }
    let dpMode = 'jalali';
    let dpGYear = new Date().getFullYear();
    let dpGMonth = new Date().getMonth() + 1;

    function setDatePickerMode(mode) {
      const next = mode === 'gregorian' ? 'gregorian' : 'jalali';
      if (next !== dpMode) {
        if (next === 'gregorian') {
          const [gy, gm] = jalaliToGregorian(dpYear, dpMonth, 15);
          dpGYear = gy; dpGMonth = gm;
        } else {
          const jStr = gregorianToJalali(dpGYear, dpGMonth, 15);
          const jp = parseJalaliParts(jStr) || [1405, 1, 1];
          dpYear = jp[0]; dpMonth = jp[1];
        }
        dpMode = next;
      }
      const bJ = document.getElementById('dpModeJalali');
      const bG = document.getElementById('dpModeGreg');
      if (bJ) bJ.classList.toggle('active', dpMode === 'jalali');
      if (bG) bG.classList.toggle('active', dpMode === 'gregorian');
      syncSegForBtn(dpMode === 'gregorian' ? bG : bJ, true);
      renderDatePicker();
      requestAnimationFrame(() => syncSegmentedGlass(document.getElementById('dpModeSeg')));
    }
    function openDatePicker(inputId) {
      dpTargetId = inputId;
      dpMode = 'jalali';
      const inp = document.getElementById(inputId);
      const rawNorm = normalizeDateStr(inp ? inp.value : '') || todayJalali();
      const parsed = parseJalaliParts(rawNorm) || [1405, 9, 1];
      dpYear = parsed[0];
      dpMonth = Math.min(12, Math.max(1, parsed[1]));
      const [gy, gm] = jalaliToGregorian(dpYear, dpMonth, parsed[2] || 1);
      dpGYear = gy; dpGMonth = gm;
      const bJ = document.getElementById('dpModeJalali');
      const bG = document.getElementById('dpModeGreg');
      if (bJ) bJ.classList.add('active');
      if (bG) bG.classList.remove('active');
      renderDatePicker();
      openSheet('datePickerSheet');
      requestAnimationFrame(() => requestAnimationFrame(() => syncSegmentedGlass(document.getElementById('dpModeSeg'))));
    }
    function dpStepMonth(delta) {
      if (dpMode === 'gregorian') {
        dpGMonth += delta;
        if (dpGMonth < 1) { dpGMonth = 12; dpGYear--; }
        else if (dpGMonth > 12) { dpGMonth = 1; dpGYear++; }
      } else {
        dpMonth += delta;
        if (dpMonth < 1) { dpMonth = 12; dpYear--; }
        else if (dpMonth > 12) { dpMonth = 1; dpYear++; }
      }
      renderDatePicker();
    }
    function dpStepYear(delta) {
      if (dpMode === 'gregorian') dpGYear += delta;
      else dpYear += delta;
      renderDatePicker();
    }
    function dpSelectDay(day) {
      const formatted = dpMode === 'gregorian'
        ? gregorianToJalali(dpGYear, dpGMonth, day)
        : (dpYear + '/' + String(dpMonth).padStart(2, '0') + '/' + String(day).padStart(2, '0'));
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = formatted; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function dpPickToday() {
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = todayJalali(); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function dpClearDate() {
      const inp = document.getElementById(dpTargetId);
      if (inp) { inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); }
      closeSheet('datePickerSheet');
    }
    function getOpenWorkDueMap() {
      const map = {};
      (state.workItems || []).forEach(w => {
        if (!isWorkOpen(w)) return;
        const dd = normalizeDateStr(w.dueDate || '');
        if (!dd) return;
        if (!map[dd]) map[dd] = [];
        map[dd].push(w);
      });
      return map;
    }
    function dpShowDayInfo(jStr) {
      const infoEl = document.getElementById('dpHoverInfo');
      if (!infoEl) return;
      const d = normalizeDateStr(jStr || '');
      if (!d) return;
      const p = parseJalaliParts(d);
      const dayLbl = p ? (toFa(p[2]) + ' ' + (JALALI_MONTHS[p[1] - 1] || '')) : toFa(d);
      const items = getOpenWorkDueMap()[d] || [];
      infoEl.style.display = 'flex';
      if (!items.length) {
        infoEl.className = 'dp-hover-info is-free';
        infoEl.innerHTML = '<span class="dp-hi-dot free"></span><span class="dp-hi-text"><strong>' + escapeHtml(dayLbl) + '</strong> — آزاد (بدون تحویل ثبت‌شده)</span>';
        return;
      }
      const listTxt = items.slice(0, 3).map(w => escapeHtml(w.title || w.type || 'کار') + (w.client ? (' (' + escapeHtml(w.client) + ')') : '')).join('، ') + (items.length > 3 ? (' و ' + toFa(items.length - 3) + ' مورد دیگر') : '');
      infoEl.className = 'dp-hover-info is-busy';
      infoEl.innerHTML = '<span class="dp-hi-dot busy"></span><span class="dp-hi-text"><strong>' + escapeHtml(dayLbl) + ' — ' + toFa(items.length) + ' تحویل:</strong> ' + listTxt + '</span>';
    }
    function renderDatePicker() {
      const showGreg = isShowGregorianEnabled();
      const wkEl = document.getElementById('dpWeekdays');
      const gridEl = document.getElementById('dpDaysGrid');
      const rangeEl = document.getElementById('dpGregRange');
      const infoEl = document.getElementById('dpHoverInfo');
      const todayStr = todayJalali();
      const todayParts = parseJalaliParts(todayStr) || [0, 0, 0];
      const selStr = normalizeDateStr((document.getElementById(dpTargetId) || {}).value || '');
      const selParts = parseJalaliParts(selStr) || [0, 0, 0];
      const dueMap = getOpenWorkDueMap();
      const hasAnyDue = Object.keys(dueMap).length > 0;
      const isDuePicker = dpTargetId === 'wDueDate' || dpTargetId === 'bDueDate' || hasAnyDue;
      if (infoEl) {
        if (isDuePicker) {
          if (selStr && dueMap[selStr]) dpShowDayInfo(selStr);
          else {
            infoEl.style.display = 'flex';
            infoEl.className = 'dp-hover-info is-hint';
            infoEl.innerHTML = '<span class="dp-hi-dot busy"></span><span class="dp-hi-text">نقطه رنگی = روز دارای تحویل کار (برای جزئیات روی روز برو)</span>';
          }
        } else {
          infoEl.style.display = 'none';
        }
      }

      if (dpMode === 'gregorian') {
        document.getElementById('dpMonthLabel').textContent = GREG_MONTHS_SHORT[dpGMonth - 1] || '';
        document.getElementById('dpYearLabel').textContent = String(dpGYear);
        if (wkEl) { wkEl.classList.add('is-ltr'); wkEl.innerHTML = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(w => '<span>' + w + '</span>').join(''); }
        if (gridEl) gridEl.classList.add('is-ltr');
        if (rangeEl) {
          const j1 = parseJalaliParts(gregorianToJalali(dpGYear, dpGMonth, 1)) || [1405, 1, 1];
          const j2 = parseJalaliParts(gregorianToJalali(dpGYear, dpGMonth, gregorianMonthDays(dpGYear, dpGMonth))) || j1;
          rangeEl.textContent = (JALALI_MONTHS[j1[1] - 1] || '') + (j1[1] !== j2[1] ? (' – ' + (JALALI_MONTHS[j2[1] - 1] || '')) : '') + ' ' + toFa(j2[0]);
          rangeEl.style.display = 'block';
        }
        const daysCount = gregorianMonthDays(dpGYear, dpGMonth);
        const startOffset = new Date(dpGYear, dpGMonth - 1, 1).getDay();
        let cells = '';
        for (let i = 0; i < startOffset; i++) cells += '<span class="dp-day empty"></span>';
        for (let d = 1; d <= daysCount; d++) {
          const jStr = gregorianToJalali(dpGYear, dpGMonth, d);
          const jp = parseJalaliParts(jStr) || [0, 0, 0];
          const isToday = (jStr === todayStr);
          const isSel = (jStr === selStr);
          const dueList = dueMap[jStr] || [];
          const hasWork = dueList.length > 0;
          const dotHtml = hasWork ? ('<span class="dp-work-dot' + (dueList.length > 1 ? ' multi' : '') + '"></span>') : '';
          const tip = hasWork ? (toFa(dueList.length) + ' تحویل: ' + dueList.map(w => (w.title || w.type || 'کار') + (w.client ? (' (' + w.client + ')') : '')).join('، ')) : '';
          cells += '<button type="button" class="dp-day has-sub' + (isToday ? ' today' : '') + (isSel ? ' selected' : '') + (hasWork ? ' has-work' : '') + '" data-jdate="' + jStr + '" title="' + escapeHtml(tip) + '" onmouseenter="dpShowDayInfo(this.dataset.jdate)" onfocus="dpShowDayInfo(this.dataset.jdate)" onclick="dpSelectDay(' + d + ')"><span>' + d + '</span><span class="dp-sub-day">' + toFa(jp[2]) + '</span>' + dotHtml + '</button>';
        }
        if (gridEl) gridEl.innerHTML = cells;
        return;
      }

      document.getElementById('dpMonthLabel').textContent = JALALI_MONTHS[dpMonth - 1];
      document.getElementById('dpYearLabel').textContent = toFa(dpYear);
      if (wkEl) { wkEl.classList.remove('is-ltr'); wkEl.innerHTML = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(w => '<span>' + w + '</span>').join(''); }
      if (gridEl) gridEl.classList.remove('is-ltr');
      if (rangeEl) {
        if (showGreg) {
          rangeEl.textContent = gregorianRangeLabelForJalaliMonth(dpYear, dpMonth);
          rangeEl.style.display = 'block';
        } else {
          rangeEl.style.display = 'none';
        }
      }
      const daysCount = jalaliMonthDays(dpYear, dpMonth);
      const [gy, gm, gd] = jalaliToGregorian(dpYear, dpMonth, 1);
      const firstDow = new Date(gy, gm - 1, gd).getDay();
      const satOffset = (firstDow + 1) % 7;
      let cells = '';
      for (let i = 0; i < satOffset; i++) cells += '<span class="dp-day empty"></span>';
      for (let d = 1; d <= daysCount; d++) {
        const jStr = dpYear + '/' + pad2(dpMonth) + '/' + pad2(d);
        const isToday = (dpYear === todayParts[0] && dpMonth === todayParts[1] && d === todayParts[2]);
        const isSel = (dpYear === selParts[0] && dpMonth === selParts[1] && d === selParts[2]);
        const dueList = dueMap[jStr] || [];
        const hasWork = dueList.length > 0;
        let subHtml = '';
        if (showGreg) {
          const [, ggm, ggd] = jalaliToGregorian(dpYear, dpMonth, d);
          const lbl = ggd === 1 ? ('1 ' + (GREG_MONTHS_SHORT[ggm - 1] || '')) : String(ggd);
          subHtml = '<span class="dp-sub-day">' + lbl + '</span>';
        }
        const dotHtml = hasWork ? ('<span class="dp-work-dot' + (dueList.length > 1 ? ' multi' : '') + '"></span>') : '';
        const tip = hasWork ? (toFa(dueList.length) + ' تحویل: ' + dueList.map(w => (w.title || w.type || 'کار') + (w.client ? (' (' + w.client + ')') : '')).join('، ')) : '';
        cells += '<button type="button" class="dp-day' + (showGreg ? ' has-sub' : '') + (isToday ? ' today' : '') + (isSel ? ' selected' : '') + (hasWork ? ' has-work' : '') + '" data-jdate="' + jStr + '" title="' + escapeHtml(tip) + '" onmouseenter="dpShowDayInfo(this.dataset.jdate)" onfocus="dpShowDayInfo(this.dataset.jdate)" onclick="dpSelectDay(' + d + ')"><span>' + toFa(d) + '</span>' + subHtml + dotHtml + '</button>';
      }
      if (gridEl) gridEl.innerHTML = cells;
    }
    function quickBatchFor(clientId) { const c = state.clients.find(x => x.id === clientId); closeSheet('clientDetailSheet'); openActionForm('batch'); if (c) { document.getElementById('bClient').value = c.name; applyClientDefaultsToBatch(); } }
    function quickPayFor(clientId) { const c = state.clients.find(x => x.id === clientId); closeSheet('clientDetailSheet'); openActionForm('payment'); if (c) { document.getElementById('pClient').value = c.name; updateSettleBtn(); } }

    function openActionForm(kind, preferBox) {
      closeSheet('quickSheet');
      populateDropdowns(true);
      const d = todayJalali();
      if (kind === 'batch') {
        document.getElementById('bDate').value = d;
        ['bHours', 'bShootFee', 'bGearDesc', 'bGearFee', 'bVidPrice', 'bDueDate', 'bNotes'].forEach(id => document.getElementById(id).value = '');
        document.getElementById('bGearPaidSelf').checked = false;
        document.getElementById('bGearCardWrap').style.display = 'none';
        document.getElementById('bVidCount').value = '4';
        document.getElementById('bVidPrefix').value = 'ریلز';
        renderPresetBars();
        applyClientDefaultsToBatch();
        restoreFormDraft('batch');
        updateBatchTotal();
        openSheet('batchSheet');
      } else if (kind === 'work') {
        document.getElementById('wEditId').value = '';
        document.getElementById('workSheetTitle').textContent = 'ثبت کار یا ویدیو';
        document.getElementById('wSubmitBtn').textContent = 'ثبت';
        document.getElementById('wPaidSelfWrap').style.display = 'block';
        document.getElementById('wCardWrap').style.display = 'none';
        document.getElementById('wPaidSelf').checked = false;
        document.getElementById('wDate').value = d;
        ['wTitle', 'wAmount', 'wDueDate', 'wNotes'].forEach(id => document.getElementById(id).value = '');
        document.getElementById('wQty').value = '1';
        setWorkType('ویدیو');
        renderPresetBars();
        if (!document.getElementById('wEditId').value) restoreFormDraft('work');
        openSheet('workSheet');
      } else if (kind === 'payment') {
        document.getElementById('pEditId').value = '';
        document.getElementById('paySheetTitle').textContent = 'ثبت دریافتی از کارفرما';
        setPaymentDepositMode('new');
        document.getElementById('pSubmitBtn').textContent = 'ثبت دریافتی';
        document.getElementById('pDate').value = d;
        document.getElementById('pAmount').value = '';
        document.getElementById('pNotes').value = '';
        updateSettleBtn();
        openSheet('paymentSheet');
      } else if (kind === 'salary') {
        const sc = getSalaryConfig();
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'ثبت حقوق ماهانه';
        document.getElementById('txSubmitBtn').textContent = 'ثبت';
        setTxType('درآمد', 'حقوق ماهانه');
        document.getElementById('txDate').value = d;
        setMoneyInput('txAmount', sc.amount || 0);
        if (!sc.amount) document.getElementById('txAmount').value = '';
        document.getElementById('txNotes').value = sc.note || 'حقوق ماهانه';
        const sel = document.getElementById('txAccount');
        if (sc.account && Array.from(sel.options).some(o => o.value === sc.account)) sel.value = sc.account;
        else {
          const mehr = state.accounts.find(a => !a.archived && a.name.includes('مهر'));
          if (mehr) sel.value = mehr.name;
        }
        renderFreqChips('txFreqChips', 'tx'); updateSalaryOvertimeHint(true); openSheet('txSheet');
      } else if (kind === 'tx') {
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'ثبت خرج یا درآمد';
        document.getElementById('txSubmitBtn').textContent = 'ثبت خرج';
        document.getElementById('txDate').value = d;
        const aw = document.getElementById('txAmountWords'); if (aw) aw.textContent = '';
        document.getElementById('txAmount').value = '';
        document.getElementById('txNotes').value = '';
        const exChkNew = document.getElementById('txExcludeIncome'); if (exChkNew) exChkNew.checked = false;
        if (typeof populateTxClientSelect === 'function') populateTxClientSelect('');
        setTxType('هزینه');
        renderFreqChips('txFreqChips', 'tx'); openSheet('txSheet');
      } else if (kind === 'transfer') {
        document.getElementById('trEditId').value = '';
        document.getElementById('trSheetTitle').textContent = 'انتقال بین کارت‌ها و باکس‌های بلو';
        document.getElementById('trSubmitBtn').textContent = 'ثبت انتقال (بدون ثبت خرج)';
        document.getElementById('trDate').value = d;
        document.getElementById('trAmount').value = '';
        document.getElementById('trNotes').value = '';
        if (preferBox) {
          const blu = state.accounts.find(a => !a.archived && a.name.includes('بلو') && a.type !== 'باکس بلو');
          const box = state.accounts.find(a => !a.archived && a.type === 'باکس بلو');
          if (blu) document.getElementById('trFrom').value = blu.name;
          if (box) document.getElementById('trTo').value = box.name;
        }
        openSheet('transferSheet');
      }
    }

    // ==================== رندر کل صفحه ====================
    function renderAll() {
      if (!anySheetOpen()) populateDropdowns(false);
      dirtyViews.home = true;
      dirtyViews.clients = true;
      dirtyViews.tasks = true;
      dirtyViews.wallet = true;
      renderViewIfDirty(activeView);
      if (window.__checkMicDim) window.__checkMicDim();
    }

    let _lastDropdownSig = '';
    function populateDropdowns(force) {
      if (!force && anySheetOpen()) return;
      const sig = state.clients.map(c => c.name).join('|') + '##' + getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name).join('|');
      if (!force && sig === _lastDropdownSig) return;
      _lastDropdownSig = sig;
      const activeAccs = state.accounts.filter(a => !a.archived);
      const cOpts = state.clients.length
        ? state.clients.map(c => '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>').join('')
        : '<option value="">ابتدا کارفرما بسازید</option>';

      ['wClient', 'pClient', 'bClient'].forEach(id => {
        const el = document.getElementById(id);
        const prev = el.value;
        el.innerHTML = cOpts;
        if (prev && state.clients.some(c => c.name === prev)) el.value = prev;
      });

      const fw = document.getElementById('filterWorkClient');
      const prevFw = fw.value;
      fw.innerHTML = '<option value="">همه کارفرماها</option>' + state.clients.map(c => '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</option>').join('');
      if (prevFw) fw.value = prevFw;

      const accOpts = activeAccs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + (a.type === 'باکس بلو' ? ' (باکس)' : '') + '</option>').join('');
      ['wPaidCard', 'bGearCard', 'txAccount', 'trFrom', 'trTo', 'fbAccount'].forEach(id => {
        const el = document.getElementById(id);
        const prev = el.value;
        el.innerHTML = accOpts;
        if (prev && activeAccs.some(a => a.name === prev)) el.value = prev;
      });

      // رفع کامل باگ ریست شدن «فقط حساب کارفرما»
      const pAcc = document.getElementById('pToAccount');
      const hadSelection = pAcc.options.length > 0;
      const prevPAcc = pAcc.value;
      pAcc.innerHTML = accOpts + '<option value="">فقط حساب کارفرما (بدون ثبت در کارت)</option>';
      if (hadSelection && (prevPAcc === '' || activeAccs.some(a => a.name === prevPAcc))) {
        pAcc.value = prevPAcc;
      }

      const fTx = document.getElementById('filterTxAccount');
      const prevFTx = fTx.value;
      fTx.innerHTML = '<option value="">همه کارت‌ها و باکس‌ها</option>' + state.accounts.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + (a.archived ? ' (بایگانی)' : '') + '</option>').join('');
      if (prevFTx) fTx.value = prevFTx;

      const mSet = new Set();
      const curM = monthKeyFromDate(todayJalali());
      if (curM) mSet.add(curM);
      state.transactions.forEach(t => { const mk = monthKeyFromDate(t.date); if (mk) mSet.add(mk); });
      const months = Array.from(mSet).sort().reverse();
      const mSel = document.getElementById('filterTxMonth');
      const prevM = mSel.value;
      mSel.innerHTML = '<option value="">همه ماه‌ها</option>' + months.map(m => '<option value="' + m + '">' + formatMonthLabel(m) + '</option>').join('');
      if (prevM && months.includes(prevM)) mSel.value = prevM;
    }

    let _dotsRaf = 0;
    function updateCarouselDots() {
      if (_dotsRaf) return;
      _dotsRaf = requestAnimationFrame(() => {
        _dotsRaf = 0;
        const wrap = document.getElementById('bankCardsList');
        const dots = document.querySelectorAll('#bankCardsDots .cdot');
        if (!wrap || !dots.length) return;
        const idx = Math.min(dots.length - 1, Math.max(0, Math.round(Math.abs(wrap.scrollLeft) / 240)));
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      });
    }

    // ==================== v51: مدل دقیق اشتراک شرکتی ====================
    // هر ماهِ یک اشتراک شرکتی دقیقاً یکی از این وضعیت‌هاست (در sub.history[ماه] با شناسه تراکنش‌ها):
    //  company    → شرکت مستقیم پرداخت کرد: هیچ تراکنشی نیست، اثر ۰
    //  awaiting   → من پرداخت کردم و شرکت باید برگرداند: پول از حساب کم شده ولی «طلب از شرکت» است، نه خرج من
    //  reimbursed → شرکت برگرداند: پرداخت و بازپرداخت هم را خنثی می‌کنند (نه خرج، نه درآمد) حتی اگر در روز/ماه دیگری باشند
    //  personal   → شرکت نمی‌پردازد (یا اشتراک شخصی است): فقط همین حالت خرج من حساب می‌شود
    function getSubHistory(sub) {
      const h = (sub && sub.history && typeof sub.history === 'object') ? Object.assign({}, sub.history) : {};
      // سازگاری با داده‌های قبلی که فقط ماه آخر را نگه می‌داشتند
      if (sub && sub.paidMonth && !h[sub.paidMonth]) {
        const reimbIds = (sub.reimbursedMonth === sub.paidMonth && Array.isArray(sub.reimbursedTxIds)) ? sub.reimbursedTxIds.slice() : [];
        const reimbAmt = (sub.reimbursedMonth === sub.paidMonth) ? (Number(sub.reimbursedAmount) || 0) : 0;
        let status = 'personal';
        if (sub.companyDirectPaidMonth === sub.paidMonth) status = 'company';
        else if (sub.companyCovered) status = reimbIds.length ? 'reimbursed' : 'awaiting';
        h[sub.paidMonth] = { status: status, paidTxId: sub.lastPaidTxId || '', paidAmount: Number(sub.lastPaidAmount) || 0, paidCard: sub.lastPaidCard || '', reimbTxIds: reimbIds, reimbAmount: reimbAmt };
      }
      return h;
    }
    let __coIdxCache = { key: '', idx: null };
    function getCompanyLinkIndex() {
      const txs = (state && state.transactions) || [];
      const key = __lsVer + '|' + txs.length + '|' + __txVer;
      if (__coIdxCache.key === key && __coIdxCache.idx) return __coIdxCache.idx;
      const idx = { exp: {}, reimb: {} };
      const byId = {};
      txs.forEach(t => { byId[t.id] = t; });
      getSubs().forEach(sub => {
        const h = getSubHistory(sub);
        Object.keys(h).forEach(ym => {
          const e = h[ym] || {};
          const reimbIds = (Array.isArray(e.reimbTxIds) ? e.reimbTxIds : []).filter(id => byId[id]);
          const reimbSum = reimbIds.reduce((a, id) => a + (Number(byId[id].amount) || 0), 0);
          reimbIds.forEach(id => { idx.reimb[id] = { subId: sub.id, title: sub.title, ym: ym, paidTxId: e.paidTxId || '' }; });
          if (e.paidTxId && byId[e.paidTxId]) {
            const paid = Number(byId[e.paidTxId].amount) || 0;
            let status = e.status || 'personal';
            if (status !== 'personal' && reimbSum > 0) status = 'reimbursed';
            // سهمی از پرداخت که «خرج من» نیست
            const covered = status === 'awaiting' ? paid : (status === 'reimbursed' ? Math.min(paid, reimbSum) : 0);
            idx.exp[e.paidTxId] = { subId: sub.id, title: sub.title, ym: ym, status: status, covered: covered, reimbSum: reimbSum, reimbTxIds: reimbIds };
          }
        });
      });
      __coIdxCache = { key: key, idx: idx };
      return idx;
    }

    function isReimbursementTx(t) {
      if (!t || t.type !== 'درآمد') return false;
      if (getCompanyLinkIndex().reimb[t.id]) return true;
      if (t.category === 'بازپرداخت هزینه') return true;
      const n = normFa((t.notes || '') + ' ' + (t.category || ''));
      return n.includes('بازپرداخت');
    }
    // پرداختی که (تمام یا بخشی از آن) خرج من نیست: منتظر بازپرداخت یا بازپرداخت‌شده
    function companyCoveredAmount(t) {
      if (!t || t.type !== 'هزینه') return 0;
      const e = getCompanyLinkIndex().exp[t.id];
      return e ? Math.min(Number(t.amount) || 0, e.covered) : 0;
    }
    function isCompanyReimbursedExpenseTx(t) {
      return companyCoveredAmount(t) >= (Number(t && t.amount) || 0) && (Number(t && t.amount) || 0) > 0;
    }
    function getCompanyLinkInfo(t) {
      if (!t) return null;
      const idx = getCompanyLinkIndex();
      return idx.exp[t.id] ? Object.assign({ role: 'paid' }, idx.exp[t.id]) : (idx.reimb[t.id] ? Object.assign({ role: 'reimb' }, idx.reimb[t.id]) : null);
    }
    // درآمد واقعی (بدون بازپرداخت و بدون برگشت قرض)
    // سهمِ مجموعه که مشتری مستقیم به کارت تو زده (مدل جلسه‌ای) — جزو درآمد نیست
    function incomeLiabilityOf(t) {
      if (!t || !t.refId) return 0;
      const v = Number(getSessionLiab()[t.refId]) || 0;
      return Math.max(0, Math.min(Number(t.amount) || 0, v));
    }
    const NON_INCOME_MARKER = '[غیردرآمدی]';
    function isGiftNonIncomeCat(cat) {
      const c = normFa(cat || '').replace(/[\u064B-\u065F\u0670\u200C]/g, '').replace(/\s+/g, ' ').trim();
      return c === 'هدیه / غیر درآمدی' || c === 'هدیه / غیردرآمدی';
    }
    function isNonIncomeDeposit(t) {
      if (!t || t.type !== 'درآمد') return false;
      if (t.excludeFromIncome) return true;
      if (isGiftNonIncomeCat(t.category)) return true;
      return String(t.notes || '').includes(NON_INCOME_MARKER);
    }
    function isRealIncomeTx(t) {
      if (!t || t.type !== 'درآمد') return false;
      const co = getCompanyLinkInfo(t);
      return !isReimbursementTx(t) && !isNonIncomeDeposit(t) && t.category !== 'قرض و دنگ' && !(co && co.role === 'reimb');
    }
    function stripNonIncomeMarker(notes) {
      return String(notes || '').replace(/\s*\[غیردرآمدی\]\s*/g, ' ').trim();
    }
    function realIncomeOf(txs) {
      return (txs || []).filter(isRealIncomeTx).reduce((a, t) => a + (Number(t.amount) || 0) - incomeLiabilityOf(t), 0);
    }
    // خرج خالص (اشتراک شرکتی و بازپرداخت‌ها کسر شده) — تنها فرمول مجاز برای «خرج»
    function netExpenseOf(txs, catFilter) {
      const r = computeNetExpensesByCat(txs || []);
      if (!catFilter) return r.total;
      return Object.keys(r.byCat).filter(catFilter).reduce((a, c) => a + r.byCat[c], 0);
    }
    // طلب از شرکت: اشتراک‌هایی که من پرداخت کردم و هنوز برنگشته
    function getCompanyReceivable() {
      const idx = getCompanyLinkIndex();
      let sum = 0;
      Object.keys(idx.exp).forEach(id => { const e = idx.exp[id]; if (e.status === 'awaiting') sum += e.covered; });
      return sum;
    }

    function renderTxCardHtml(t, withActions) {
      const coLink = getCompanyLinkInfo(t);
      const isReimb = isReimbursementTx(t) || !!(coLink && coLink.role === 'paid' && coLink.covered > 0);
      const isNonInc = !isReimb && isNonIncomeDeposit(t);
      const isInc = t.type === 'درآمد' && !isReimb && !isNonInc, isTr = t.type === 'انتقال';
      const zeroEff = !!(coLink && coLink.role !== 'reimb' && t.type === 'هزینه' && coLink.covered >= t.amount && t.amount > 0);
      const col = zeroEff ? 'var(--c-zero)' : ((isReimb || isTr || isNonInc) ? 'var(--c-co)' : (isInc ? 'var(--c-inc)' : 'var(--c-exp)'));
      const kind = isReimb ? 'reimb' : (isTr ? 'tr' : (isInc ? 'inc' : 'exp'));
      const sign = isReimb ? '↺ ' : ((isInc || isNonInc) ? '+' : (isTr ? '⇄ ' : '−'));
      const flow = isTr ? escapeHtml(t.fromAccount) + ' به ' + escapeHtml(t.toAccount) : escapeHtml((isInc || isNonInc || isReimb) ? t.toAccount : t.fromAccount);
      const safeId = escapeHtml(t.id).replace(/'/g, "\\'");
      const coTag = !coLink ? '' : (coLink.role === 'reimb' ? 'بازپرداخت شرکت'
        : (coLink.status === 'awaiting' ? 'منتظر بازپرداخت شرکت' : (coLink.covered >= t.amount ? 'بازپرداخت شد' : (coLink.covered > 0 ? 'بخشی بازپرداخت شد' : ''))));
      const src = t.refId ? getTxSource(t) : null;
      const chips = [];
      if (/پیامک/.test(t.notes || '') || (src && src.kind === 'payment' && src.pay.method === 'پیامک بانک')) chips.push('<span class="tx-chip sms">پیامک</span>');
      const isActualCompanyTx = !!(coLink && (coLink.role === 'reimb' || coLink.status !== 'personal'));
      if (isActualCompanyTx) chips.push('<span class="tx-chip co">شرکتی</span>');
      if (isNonInc) chips.push('<span class="tx-chip noninc">غیردرآمدی</span>');
      const isSubPay = !!coLink || /اشتراک/.test(t.notes || '');
      if (t.category === 'قسط و قبض') chips.push('<span class="tx-chip inst">' + (isSubPay ? 'اشتراک' : 'قسط') + '</span>');
      if (src) chips.push('<span class="tx-chip cli">' + (src.kind === 'work' ? 'کار' : 'کارفرما') + '</span>');
      const titleTxt = escapeHtml(t.category || t.type) + (t.client ? '، ' + escapeHtml(t.client) : '');
      const subParts = [];
      if (coTag) subParts.push(escapeHtml(coTag));
      if (flow) subParts.push(flow);
      const cleanNote = stripNonIncomeMarker(t.notes);
      if (cleanNote) subParts.push(escapeHtml(cleanNote));
      const row =
        '<div class="row-card tx-row-tap" onclick="openTxDetailSheet(\'' + safeId + '\')">' +
          '<div class="row-top" style="align-items:center;">' +
            '<div class="tx-row-wrap" style="min-width:0;flex:1;align-items:center;">' +
              catIconHtml(catKeyFor(t.category, kind)) +
              '<div style="min-width:0;flex:1;">' +
                '<p class="row-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span class="cat-dot" style="background:' + getCatColor(t.category || t.type) + ';"></span>' + titleTxt + '</p>' +
                '<div class="row-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' +
                  (chips.length ? '<span class="tx-chips">' + chips.join('') + '</span>' : '') + subParts.join('، ') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<strong class="tx-amt' + (zeroEff ? ' zero' : '') + '" style="color:' + col + ';"><bdi dir="ltr">' + sign + maskAmt(fmt(t.amount)) + '</bdi></strong>' +
          '</div>' +
        '</div>';
      if (!withActions) return row;
      const idAttr = escapeHtml(t.id);
      return '<div class="tx-swipe">' +
        '<div class="tx-swipe-act tx-swipe-edit"><button type="button" data-act="editTx" data-id="' + idAttr + '" aria-label="ویرایش تراکنش">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>ویرایش</button></div>' +
        '<div class="tx-swipe-act tx-swipe-del"><button type="button" data-act="delTx" data-id="' + idAttr + '" aria-label="حذف تراکنش">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>حذف</button></div>' +
        row +
      '</div>';
    }


    // ==================== بازپرداخت هزینه، دنگ سریع و مقایسه هوشمند ====================
    function openReimburseModal(kind, id) {
      const sel = document.getElementById('reimbCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      let defAmt = 0, defCard = accs[0] ? accs[0].name : '', defNote = 'بازپرداخت هزینه';
      const subIdInp = document.getElementById('reimbSubId');
      if (subIdInp) subIdInp.value = (kind === 'sub' ? id : '');
      if (kind === 'sub') {
        const s = getSubs().find(x => x.id === id);
        if (s) {
          // همان ماه بازی که applySubReimbursementRecord انتخاب می‌کند (اولویت ماه جاری)
          const curM = monthKeyFromDate(todayJalali());
          const h = getSubHistory(s);
          const open = Object.keys(h).sort().reverse().filter(ym => h[ym].paidTxId && h[ym].status !== 'company' && (Number(h[ym].reimbAmount) || 0) < (Number(h[ym].paidAmount) || 0));
          const ym = open.includes(curM) ? curM : (open[0] || curM);
          const e = h[ym] || {};
          const paidAmt = Number(e.paidAmount) || subAmountToToman(s);
          const alreadyReimb = Number(e.reimbAmount) || 0;
          defAmt = Math.max(0, paidAmt - alreadyReimb) || paidAmt;
          defCard = e.paidCard || s.card || defCard;
          defNote = 'بازپرداخت اشتراک ' + s.title;
        }
      } else if (kind === 'tx') {
        const t = state.transactions.find(x => x.id === id);
        if (t) {
          defAmt = Number(t.amount) || 0;
          defCard = t.fromAccount || defCard;
          defNote = 'بازپرداخت ' + (t.notes || t.category || 'هزینه');
        }
      }
      if (defCard && sel) sel.value = defCard;
      setMoneyInput('reimbAmount', defAmt);
      document.getElementById('reimbDate').value = todayJalali();
      document.getElementById('reimbNote').value = defNote;
      openSheet('reimburseSheet');
    }

    function submitReimburse(e) {
      e.preventDefault();
      const card = document.getElementById('reimbCard').value;
      const amt = parseNum(document.getElementById('reimbAmount').value);
      const date = normalizeDateStr(document.getElementById('reimbDate').value) || todayJalali();
      const note = document.getElementById('reimbNote').value.trim() || 'بازپرداخت هزینه';
      const subId = (document.getElementById('reimbSubId') || {}).value || '';
      if (!card || amt <= 0) return showToast('کارت و مبلغ معتبر وارد کن');
      const txId = genId('tx');
      closeSheet('reimburseSheet');
      enqueueOp('addTransaction', {
        id: txId, date: date, type: 'درآمد', category: 'بازپرداخت هزینه',
        fromAccount: '', toAccount: card, client: '', amount: amt, notes: note
      }, 'بازپرداخت ' + fmt(amt) + ' ت به کارت ' + card + ' ثبت شد');
      if (subId) applySubReimbursementRecord(subId, amt, txId, card);
    }

    function updateDongPreview(totalAmt) {
      const n = Math.max(2, parseInt(toEn((document.getElementById('dongPeopleInput') || {}).value || '2'), 10) || 2);
      const share = Math.round((Number(totalAmt) || 0) / n);
      const el = document.getElementById('dongSharePreview');
      if (el) el.textContent = 'سهم هر نفر (' + toFa(n) + ' نفر): ' + fmt(share) + ' تومان';
    }

    function copyDongMsg(txId) {
      const t = state.transactions.find(x => x.id === txId);
      if (!t) return;
      const n = Math.max(2, parseInt(toEn((document.getElementById('dongPeopleInput') || {}).value || '2'), 10) || 2);
      const share = Math.round((Number(t.amount) || 0) / n);
      const cardObj = state.accounts.find(a => a.name === t.fromAccount && a.cardNumber) || state.accounts.find(a => !a.archived && a.cardNumber);
      const cardLine = cardObj ? ('\nشماره کارت (' + cardObj.name + '): ' + cardObj.cardNumber) : '';
      const title = t.notes || t.category || 'هزینه مشترک';
      const msg = 'دنگ ' + title + ' (کل: ' + fmt(t.amount) + ' تومان بین ' + toFa(n) + ' نفر)\nسهم هر نفر: ' + fmt(share) + ' تومان' + cardLine;
      copyText(msg, 'متن دنگ و شماره کارت کپی شد');
    }

    function computeNetExpensesByCat(scopeTxs) {
      const idx = getCompanyLinkIndex();
      const exps = (scopeTxs || []).filter(t => t.type === 'هزینه' && t.category !== 'قرض و دنگ' && t.category !== 'سهم مجموعه');
      // بازپرداخت‌های متصل به اشتراک، با پرداخت خودشان خنثی شده‌اند؛ فقط بازپرداخت‌های آزاد از خرج کم می‌شوند
      const freeReimbs = (scopeTxs || []).filter(t => isReimbursementTx(t) && !idx.reimb[t.id]);
      const byCat = {};
      exps.forEach(t => {
        const c = t.category || 'سایر';
        const eff = (Number(t.amount) || 0) - companyCoveredAmount(t);
        if (eff > 0) byCat[c] = (byCat[c] || 0) + eff;
      });
      let remReimb = freeReimbs.reduce((a, t) => a + (Number(t.amount) || 0), 0);
      if (remReimb > 0 && byCat['قسط و قبض']) {
        const cut = Math.min(byCat['قسط و قبض'], remReimb);
        byCat['قسط و قبض'] -= cut;
        remReimb -= cut;
        if (byCat['قسط و قبض'] <= 0) delete byCat['قسط و قبض'];
      }
      if (remReimb > 0) {
        Object.keys(byCat).sort((x, y) => byCat[y] - byCat[x]).forEach(c => {
          if (remReimb <= 0) return;
          const cut = Math.min(byCat[c], remReimb);
          byCat[c] -= cut;
          remReimb -= cut;
          if (byCat[c] <= 0) delete byCat[c];
        });
      }
      const total = Object.values(byCat).reduce((a, v) => a + v, 0);
      return { byCat: byCat, total: total };
    }

    function renderWalletSmartCompare(selectedMonth) {
      const el = document.getElementById('walletSmartCompare');
      if (!el) return;
      const curM = selectedMonth || monthKeyFromDate(todayJalali());
      const prevM = prevMonthKey(curM);
      const netExpFor = (ym) => {
        return netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === ym));
      };
      const curExp = netExpFor(curM);
      const prevExp = netExpFor(prevM);
      const curScope = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
      const netCat = computeNetExpensesByCat(curScope);
      if (!netCat.total && prevExp <= 0) { el.innerHTML = ''; return; }
      const top = Object.entries(netCat.byCat).sort((a, b) => b[1] - a[1])[0];
      const topTxt = top ? ('بیشترین خرج: <strong>' + escapeHtml(top[0]) + '</strong> (' + toFa(Math.round((top[1] / Math.max(1, netCat.total)) * 100)) + '٪)') : '';
      let cmpTxt = '';
      if (prevExp > 0) {
        const pct = Math.round(((curExp - prevExp) / prevExp) * 100);
        if (pct < 0) cmpTxt = '<span style="color:var(--success);font-weight:700;">' + toFa(Math.abs(pct)) + '٪ کمتر</span> از ماه قبل خرج کردی';
        else if (pct > 0) cmpTxt = '<span style="color:var(--danger);font-weight:700;">' + toFa(pct) + '٪ بیشتر</span> از ماه قبل خرج کردی';
        else cmpTxt = 'خرج این ماه دقیقاً هم‌اندازه ماه قبل بوده';
      }
      el.innerHTML = '<div class="smart-cmp-line">' + [cmpTxt, topTxt].filter(Boolean).join('، ') + '</div>';
    }

    function openTxDetailSheet(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      const coLinkD = getCompanyLinkInfo(t);
      const isReimb = isReimbursementTx(t);
      const isNonInc = !isReimb && isNonIncomeDeposit(t);
      const isInc = t.type === 'درآمد' && !isReimb && !isNonInc, isTr = t.type === 'انتقال', isExp = t.type === 'هزینه';
      const col = (isReimb || isNonInc) ? 'var(--primary)' : (isInc ? 'var(--success)' : (isTr ? 'var(--primary)' : 'var(--danger)'));
      const sign = isReimb ? '↺ ' : ((isInc || isNonInc) ? '+' : (isTr ? '⇄ ' : '−'));
      const flow = isTr ? (escapeHtml(t.fromAccount) + ' به ' + escapeHtml(t.toAccount)) : escapeHtml((isInc || isNonInc || isReimb) ? t.toAccount : t.fromAccount);
      const safeId = escJsAttr(t.id);
      const cleanNote = stripNonIncomeMarker(t.notes);
      const body = document.getElementById('txDetailBody');
      if (!body) return;
      body.innerHTML =
        '<div class="tx-det-hero">' +
          '<div style="font-size:11.5px;color:var(--muted);">' + escapeHtml(isReimb ? 'بازپرداخت شرکتی' : (isNonInc ? 'واریز غیردرآمدی' : (coLinkD && coLinkD.role === 'paid' ? (coLinkD.status === 'awaiting' ? 'پرداخت اشتراک شرکتی، منتظر بازپرداخت' : (coLinkD.covered >= t.amount ? 'پرداخت اشتراک شرکتی، بازپرداخت شد' : t.type)) : t.type))) + (t.category ? ('، ' + escapeHtml(t.category)) : '') + '</div>' +
          '<div class="tx-det-amt" style="color:' + col + ';">' + sign + maskAmt(fmt(t.amount)) + ' <span style="font-size:13px;font-weight:500;">تومان</span></div>' +
          '<div style="font-size:11.5px;color:var(--muted);">' + toFa(escapeHtml(t.date || '')) + '</div>' +
        '</div>' +
        '<div class="tx-det-grid">' +
          '<div class="tx-det-row"><span class="tx-det-lbl">' + (isTr ? 'مسیر انتقال' : ((isInc || isNonInc || isReimb) ? 'واریز به کارت' : 'برداشت از کارت')) + '</span><strong>' + flow + '</strong></div>' +
          '<div class="tx-det-row"><span class="tx-det-lbl">دسته‌بندی</span><strong>' + escapeHtml(t.category || t.type) + '</strong></div>' +
          (t.client ? '<div class="tx-det-row"><span class="tx-det-lbl">مرتبط با کارفرما</span><strong>' + escapeHtml(t.client) + '</strong></div>' : '') +
        '</div>' +
        '<div class="tx-det-note-box">' +
          '<div style="font-size:11px;color:var(--muted);margin-bottom:4px;">یادداشت</div>' +
          (cleanNote ? '<div>' + escapeHtml(cleanNote) + '</div>' : '<div style="color:var(--muted);">یادداشتی ثبت نشده — از دکمه ویرایش می‌توانی اضافه کنی.</div>') +
        '</div>' +
        '<div class="tx-det-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'txDetailSheet\'); openEditTx(\'' + safeId + '\')">ویرایش</button>' +
          (isExp
            ? '<button type="button" class="btn btn-soft btn-sm" style="color:var(--primary);" onclick="closeSheet(\'txDetailSheet\'); openReimburseModal(\'tx\',\'' + safeId + '\')">بازپرداخت</button>'
            : '<button type="button" class="btn btn-soft btn-sm" onclick="repeatTxForToday(\'' + safeId + '\')">تکرار امروز</button>') +
          '<button type="button" class="btn btn-soft btn-sm" style="color:var(--danger);" onclick="closeSheet(\'txDetailSheet\'); handleDeleteTx(\'' + safeId + '\')">حذف</button>' +
        '</div>' +
        (isExp ? '<button type="button" class="btn btn-soft btn-sm" style="width:100%;margin-top:8px;" onclick="repeatTxForToday(\'' + safeId + '\')">تکرار همین خرج برای امروز</button>' : '');
      openSheet('txDetailSheet');
    }

    function repeatTxForToday(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      closeSheet('txDetailSheet');
      populateDropdowns(true);
      const today = todayJalali();
      if (t.type === 'انتقال') {
        document.getElementById('trEditId').value = '';
        document.getElementById('trSheetTitle').textContent = 'تکرار انتقال برای امروز';
        document.getElementById('trSubmitBtn').textContent = 'ثبت انتقال';
        document.getElementById('trFrom').value = t.fromAccount;
        document.getElementById('trTo').value = t.toAccount;
        setMoneyInput('trAmount', t.amount);
        document.getElementById('trDate').value = today;
        document.getElementById('trNotes').value = t.notes || '';
        openSheet('transferSheet');
      } else {
        document.getElementById('txEditId').value = '';
        document.getElementById('txSheetTitle').textContent = 'تکرار تراکنش برای امروز';
        document.getElementById('txSubmitBtn').textContent = 'ثبت';
        if (typeof populateTxClientSelect === 'function') populateTxClientSelect(t.client || '');
        setTxType(t.type, t.category);
        document.getElementById('txAccount').value = t.type === 'هزینه' ? t.fromAccount : t.toAccount;
        setMoneyInput('txAmount', t.amount);
        document.getElementById('txDate').value = today;
        document.getElementById('txNotes').value = stripNonIncomeMarker(t.notes || '');
        const exChkRep = document.getElementById('txExcludeIncome');
        if (exChkRep) exChkRep.checked = isNonIncomeDeposit(t);
        renderFreqChips('txFreqChips', 'tx'); updateTxAmountWords(); openSheet('txSheet');
      }
    }

    // ==================== تنظیمات عمومی، حقوق، یادآورها و پیش‌نویس ====================
    function getSalaryConfig() {
      try { return JSON.parse(localStorage.getItem('cutkif_salary_cfg') || '{}') || {}; } catch (e) { return {}; }
    }
    function getInvoiceBrandName() {
      try { const b = localStorage.getItem('cutkif_brand_name'); if (b && b.trim()) return b.trim(); } catch (e) {}
      return 'Jib';
    }
    function saveSalaryConfig() {
      const amt = parseNum(document.getElementById('cfgSalaryAmt').value);
      const acc = document.getElementById('cfgSalaryAcc').value;
      const dayRaw = parseInt(toEn(normFa((document.getElementById('cfgSalaryDay') || {}).value || '')), 10);
      const payDay = (dayRaw >= 1 && dayRaw <= 30) ? dayRaw : 0;
      const brand = ((document.getElementById('cfgBrandName') || {}).value || '').trim();
      const defHolder = ((document.getElementById('cfgDefaultCardHolder') || {}).value || '').trim();
      if (defHolder) localStorage.setItem(DEFAULT_HOLDER_KEY, defHolder); else localStorage.removeItem(DEFAULT_HOLDER_KEY);
      const spendCap = parseNum((document.getElementById('cfgMonthlySpendCap') || {}).value || '');
      const savingsTarget = parseNum((document.getElementById('cfgMonthlySavingsTarget') || {}).value || '');
      const otRateVal = parseNum((document.getElementById('cfgOvertimeRate') || {}).value || '');
      if (typeof setOvertimeHourlyRate === 'function') setOvertimeHourlyRate(otRateVal, true);
      try {
        localStorage.setItem('cutkif_salary_cfg', JSON.stringify({ amount: amt, account: acc, payDay: payDay, note: 'حقوق ماهانه', monthlySpendCap: spendCap, monthlySavingsTarget: savingsTarget }));
        if (brand) localStorage.setItem('cutkif_brand_name', brand);
        else localStorage.removeItem('cutkif_brand_name');
      } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('تنظیمات حقوق و برند فاکتور ذخیره شد');
    }
    function resetSalaryConfig() {
      if (!confirm('تنظیمات حقوق ماهانه و نام برند به حالت پیش‌فرض برگردد؟')) return;
      try {
        localStorage.removeItem('cutkif_salary_cfg');
        localStorage.removeItem('cutkif_brand_name');
      } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      populateGeneralSettingsUI();
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('تنظیمات حقوق و نام برند به حالت پیش‌فرض برگشت');
    }
    function setSalaryBaseFromTx() {
      const amt = parseNum((document.getElementById('txAmount') || {}).value);
      if (!(amt > 0)) return;
      const sc = getSalaryConfig();
      sc.amount = amt;
      try { localStorage.setItem('cutkif_salary_cfg', JSON.stringify(sc)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      populateGeneralSettingsUI();
      updateSalaryOvertimeHint();
      renderDailyAllowanceCard();
      if (typeof renderForecastCard === 'function') renderForecastCard();
      showToast('پایه حقوق ماهانه به ' + fmt(amt) + ' ت تغییر کرد');
    }
    function adjustTxSalaryDelta(delta) {
      const ex = document.getElementById('txSalExtra');
      const dd = document.getElementById('txSalDeduct');
      if (ex && dd) {
        if (delta >= 0) {
          const cur = parseNum(ex.value) || 0;
          ex.value = fmt(cur + Number(delta));
        } else {
          const cur = parseNum(dd.value) || 0;
          dd.value = fmt(cur + Math.abs(Number(delta)));
        }
        onTxSalaryCalcInput();
        return;
      }
      const el = document.getElementById('txAmount');
      if (!el) return;
      const sc = getSalaryConfig();
      const cur = parseNum(el.value) || (sc && sc.amount > 0 ? sc.amount : 0);
      const next = Math.max(0, cur + Number(delta || 0));
      setMoneyInput('txAmount', next);
      updateSalaryOvertimeHint();
    }
    function onTxSalaryCalcInput() {
      const base = parseNum((document.getElementById('txSalBase') || {}).value);
      const extra = parseNum((document.getElementById('txSalExtra') || {}).value);
      const deduct = parseNum((document.getElementById('txSalDeduct') || {}).value);
      const total = Math.max(0, base + extra - deduct);
      setMoneyInput('txAmount', total);
      const noteEl = document.getElementById('txNotes');
      if (noteEl) {
        const parts = [];
        if (base > 0) parts.push('پایه ' + fmtCompact(base));
        if (extra > 0) parts.push('+' + fmtCompact(extra) + ' اضافه‌کار');
        if (deduct > 0) parts.push('−' + fmtCompact(deduct) + ' کسری');
        noteEl.value = parts.length > 1 ? ('حقوق ماهانه (' + parts.join('، ') + ')') : 'حقوق ماهانه';
      }
      const sumEl = document.getElementById('txSalSummary');
      if (sumEl) {
        sumEl.innerHTML = 'جمع واریزی این ماه: <strong>' + fmt(total) + ' تومان</strong>';
      }
    }
    function saveTxSalBaseQuick() {
      const base = parseNum((document.getElementById('txSalBase') || {}).value);
      if (!base || base <= 0) return showToast('ابتدا مبلغ پایه حقوق را وارد کن');
      const sc = getSalaryConfig();
      sc.amount = base;
      try { localStorage.setItem('cutkif_salary_cfg', JSON.stringify(sc)); } catch (e) {}
      if (typeof schedulePrefsPush === 'function') schedulePrefsPush();
      showToast('پایه حقوق ثابت روی ' + fmt(base) + ' تومان ذخیره شد');
    }
    function updateSalaryOvertimeHint(forceRebuild) {
      const box = document.getElementById('txSalaryHint');
      if (!box) return;
      const type = (document.getElementById('txType') || {}).value;
      const cat = (document.getElementById('txCategory') || {}).value;
      if (type === 'درآمد' && cat === 'حقوق ماهانه') {
        box.style.display = 'block';
        if (!forceRebuild && document.getElementById('txSalBase')) return;
        const sc = getSalaryConfig();
        const curAmt = parseNum((document.getElementById('txAmount') || {}).value);
        const baseVal = (sc && sc.amount > 0) ? sc.amount : curAmt;
        const extraVal = (sc && sc.amount > 0 && curAmt > sc.amount) ? (curAmt - sc.amount) : 0;
        const deductVal = (sc && sc.amount > 0 && curAmt > 0 && curAmt < sc.amount) ? (sc.amount - curAmt) : 0;
        const total = Math.max(0, baseVal + extraVal - deductVal);
        box.innerHTML =
          '<div class="sal-calc-card">' +
            '<div class="sal-calc-head">' +
              '<span>محاسبه ساده حقوق این ماه</span>' +
              '<button type="button" class="mini-btn" onclick="saveTxSalBaseQuick()">ذخیره پایه ثابت</button>' +
            '</div>' +
            '<div class="sal-calc-grid">' +
              '<div class="sal-calc-f"><label>پایه حقوق</label><input type="text" inputmode="numeric" class="input" id="txSalBase" dir="ltr" placeholder="مثلاً 25,000,000" value="' + (baseVal > 0 ? fmt(baseVal) : '') + '" oninput="formatMoneyInput(this); onTxSalaryCalcInput();" /></div>' +
              '<div class="sal-calc-f"><label>اضافه‌کار / پاداش (+)</label><input type="text" inputmode="numeric" class="input" id="txSalExtra" dir="ltr" placeholder="0" value="' + (extraVal > 0 ? fmt(extraVal) : '') + '" oninput="formatMoneyInput(this); onTxSalaryCalcInput();" /></div>' +
              '<div class="sal-calc-f"><label>کسری / بیمه (−)</label><input type="text" inputmode="numeric" class="input" id="txSalDeduct" dir="ltr" placeholder="0" value="' + (deductVal > 0 ? fmt(deductVal) : '') + '" oninput="formatMoneyInput(this); onTxSalaryCalcInput();" /></div>' +
            '</div>' +
            '<div class="sal-calc-sum" id="txSalSummary">جمع واریزی این ماه: <strong>' + fmt(total) + ' تومان</strong></div>' +
            (function() {
              if (typeof getOvertimeLogs !== 'function') return '';
              const curM = monthKeyFromDate(todayJalali());
              const openMonths = Array.from(new Set(getOvertimeLogs().map(getOvertimeItemBillingMonth)))
                .filter(ym => !isOvertimeMonthSettled(ym) && ym <= curM)
                .sort();
              if (!openMonths.length) return '';
              const targetYm = openMonths[0];
              const ost = getOvertimeMonthStats(targetYm);
              if (!(ost.hours > 0)) return '';
              return '<label style="display:flex;align-items:center;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;cursor:pointer;">' +
                '<input type="checkbox" id="txSettleOtChk" data-ym="' + escJsAttr(targetYm) + '" checked style="width:16px;height:16px;accent-color:var(--primary);" />' +
                '<span>اضافه‌کاری دوره <strong>' + escapeHtml(formatMonthLabel(targetYm)) + '</strong> (' + formatHoursFa(ost.hours) + ') همراه این حقوق تسویه شود</span>' +
              '</label>';
            })() +
          '</div>';
      } else {
        box.style.display = 'none';
        box.innerHTML = '';
      }
    }
    function getLockTimeoutMs() {
      try { const v = parseInt(localStorage.getItem('cutkif_lock_timeout') || '30000', 10); return isNaN(v) ? 30000 : v; } catch (e) { return 30000; }
    }
    function saveLockTimeout() {
      const v = document.getElementById('cfgLockTimeout').value;
      try { localStorage.setItem('cutkif_lock_timeout', String(v)); } catch (e) {}
      showToast('زمان قفل خودکار ذخیره شد');
    }
    function toggleStartPrivacy() {
      const cur = localStorage.getItem('cutkif_start_priv') === '1';
      const next = !cur;
      try { localStorage.setItem('cutkif_start_priv', next ? '1' : '0'); } catch (e) {}
      const swSafe = document.getElementById('swSafeMode'); if (swSafe) swSafe.classList.toggle('on', isSafeModeOn());
      const sw = document.getElementById('swStartPrivacy');
      if (sw) sw.classList.toggle('on', next);
      showToast(next ? 'مخفی‌سازی خودکار هنگام ورود فعال شد' : 'مخفی‌سازی خودکار هنگام ورود غیرفعال شد');
    }
    const VOICE_FAB_KEY = 'jib_voice_fab_v1';
    function isVoiceFabEnabled() {
      try { return localStorage.getItem(VOICE_FAB_KEY) !== '0'; } catch (e) { return true; }
    }
    function applyVoiceFabUI() {
      const on = isVoiceFabEnabled();
      if (document.body) document.body.classList.toggle('hide-voice-fab', !on);
      const swV = document.getElementById('swVoiceFab');
      if (swV) swV.classList.toggle('on', on);
    }
    const VOICE_AUTOSTART_KEY = 'cutkif_voice_autostart_v1';
    function isVoiceAutoStartEnabled() {
      try { return localStorage.getItem(VOICE_AUTOSTART_KEY) === '1'; } catch (e) { return false; }
    }
    function toggleVoiceAutoStart() {
      const next = !isVoiceAutoStartEnabled();
      try { localStorage.setItem(VOICE_AUTOSTART_KEY, next ? '1' : '0'); } catch (e) {}
      const sw = document.getElementById('swVoiceAutoStart');
      if (sw) sw.classList.toggle('on', next);
      showToast(next ? 'میکروفون با زدن دکمه شناور خودکار شروع می‌شود' : 'شروع خودکار میکروفون خاموش شد');
    }
    function toggleVoiceFab() {
      const next = !isVoiceFabEnabled();
      try { localStorage.setItem(VOICE_FAB_KEY, next ? '1' : '0'); } catch (e) {}
      applyVoiceFabUI(); if (typeof applyFixedSalaryUI === 'function') applyFixedSalaryUI();
      if (typeof updateFinanceCycleSettingsUI === 'function') updateFinanceCycleSettingsUI();
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      showToast(next ? 'دکمه شناور دستیار صوتی فعال شد' : 'دکمه شناور مخفی شد (نگه داشتن + همچنان فعال است)');
    }
    function populateGeneralSettingsUI() {
      applyVoiceFabUI();
      const swVas = document.getElementById('swVoiceAutoStart');
      if (swVas) swVas.classList.toggle('on', isVoiceAutoStartEnabled());
      const swGreg = document.getElementById('swShowGregorian');
      if (swGreg) swGreg.classList.toggle('on', isShowGregorianEnabled());
      const swSafe = document.getElementById('swSafeMode');
      if (swSafe) swSafe.classList.toggle('on', isSafeModeOn());
      const sw = document.getElementById('swStartPrivacy');
      if (sw) sw.classList.toggle('on', localStorage.getItem('cutkif_start_priv') === '1');
      const lt = document.getElementById('cfgLockTimeout');
      if (lt) lt.value = String(getLockTimeoutMs());
      const sc = getSalaryConfig();
      const salAmt = document.getElementById('cfgSalaryAmt');
      if (salAmt) { if (sc.amount) setMoneyInput('cfgSalaryAmt', sc.amount); else salAmt.value = ''; }
      const salDay = document.getElementById('cfgSalaryDay');
      if (salDay) salDay.value = sc.payDay ? String(sc.payDay) : '';
      const otRateEl = document.getElementById('cfgOvertimeRate');
      if (otRateEl && typeof getOvertimeHourlyRate === 'function') { const r = getOvertimeHourlyRate(); if (r > 0) setMoneyInput('cfgOvertimeRate', r); else otRateEl.value = ''; }
      const capEl = document.getElementById('cfgMonthlySpendCap');
      if (capEl) { if (sc.monthlySpendCap) setMoneyInput('cfgMonthlySpendCap', sc.monthlySpendCap); else capEl.value = ''; }
      const savEl = document.getElementById('cfgMonthlySavingsTarget');
      if (savEl) { if (sc.monthlySavingsTarget) setMoneyInput('cfgMonthlySavingsTarget', sc.monthlySavingsTarget); else savEl.value = ''; }
      if (typeof syncAccentColorUI === 'function') syncAccentColorUI();
      const dhEl = document.getElementById('cfgDefaultCardHolder');
      if (dhEl) dhEl.value = getDefaultCardHolder();
      const brEl = document.getElementById('cfgBrandName');
      if (brEl) { try { brEl.value = localStorage.getItem('cutkif_brand_name') || ''; } catch (e) { brEl.value = ''; } }
      const salAcc = document.getElementById('cfgSalaryAcc');
      if (salAcc) {
        const activeAccs = getOrderedCards(state.accounts.filter(a => !a.archived));
        salAcc.innerHTML = activeAccs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
        if (sc.account && activeAccs.some(a => a.name === sc.account)) salAcc.value = sc.account;
        else {
          const mehr = activeAccs.find(a => a.name.includes('مهر'));
          if (mehr) salAcc.value = mehr.name;
        }
      }
    }

    let cardReorderMode = false;
    function getSavedCardOrder() {
      try { const a = JSON.parse(localStorage.getItem('cutkif_card_order') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveCardOrder(ids) {
      try { localStorage.setItem('cutkif_card_order', JSON.stringify(ids)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    function getOrderedCards(visibleAccs) {
      const order = getSavedCardOrder();
      const idxMap = {};
      order.forEach((id, idx) => { idxMap[id] = idx; });
      return visibleAccs.slice().sort((a, b) => {
        const ia = (a.id in idxMap) ? idxMap[a.id] : 9999;
        const ib = (b.id in idxMap) ? idxMap[b.id] : 9999;
        return ia - ib;
      });
    }
    function toggleCardReorderMode() {
      cardReorderMode = !cardReorderMode;
      const btn = document.getElementById('btnCardOrderToggle');
      if (btn) btn.textContent = cardReorderMode ? 'پایان چیدمان' : 'چیدمان';
      renderHome();
    }
    function moveCardOrder(id, delta) {
      const visible = getOrderedCards(state.accounts.filter(a => !a.archived));
      const ids = visible.map(a => a.id);
      const i = ids.indexOf(id);
      const j = i + delta;
      if (i < 0 || j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      saveCardOrder(ids);
      renderHome();
      populateDropdowns(false);
    }

    
    
    // ==================== اشتراک‌ها (تومان/دلار/یورو با نرخ روز) + سهمیه مجاز امروز ====================
    const SUBS_KEY = 'cutkif_subs_v1';
    const FX_KEY = 'cutkif_fx_rates_v1';

    function getSubs() { return getActiveSectionArray(SUBS_KEY); }
    function saveSubs(arr) {
      __coIdxCache = { key: '', idx: null };
      const full = saveMergedSectionArray(SUBS_KEY, arr);
      queueCloudExtrasSync('subscriptions', full);
      if (typeof renderWalletSubsPane === 'function') renderWalletSubsPane();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
    }
    function getFxRates() {
      try {
        const o = JSON.parse(localStorage.getItem(FX_KEY) || '{}');
        return {
          usd: Number(o.usd) || 0,
          eur: Number(o.eur) || 0,
          source: o.source || '',
          updatedAt: o.updatedAt || ''
        };
      } catch (e) { return { usd: 0, eur: 0, source: '', updatedAt: '' }; }
    }
    function isValidFxRateVal(v) {
      const n = Number(v) || 0;
      return n >= 10000 && n <= 600000;
    }
    function saveFxRates(obj) {
      const clean = {
        usd: Number(obj && obj.usd) || 0,
        eur: Number(obj && obj.eur) || 0,
        source: String((obj && obj.source) || 'دستی'),
        updatedAt: (obj && obj.updatedAt) ? String(obj.updatedAt) : new Date().toISOString()
      };
      try { localStorage.setItem(FX_KEY, JSON.stringify(clean)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderWalletSubsPane === 'function') renderWalletSubsPane();
    }
    function maybeAutoRefreshFx() {
      if (!config.apiUrl || !config.secretKey) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      const fx = getFxRates();
      const ts = fx.updatedAt ? Date.parse(fx.updatedAt) : 0;
      const stale = !ts || isNaN(ts) || (Date.now() - ts > 12 * 3600 * 1000) || !(fx.usd > 0);
      if (stale) refreshFxRates(false);
    }
    function formatFxTimestampFa(iso) {
      if (!iso) return 'بروزرسانی نشده';
      const d = new Date(iso);
      if (isNaN(d.getTime())) return 'نامشخص';
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      const ageMin = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
      if (ageMin < 2) return 'هم‌اکنون';
      if (ageMin < 60) return toFa(ageMin) + ' دقیقه پیش';
      const ageHr = Math.round(ageMin / 60);
      if (ageHr < 24) return toFa(ageHr) + ' ساعت پیش (' + toFa(hh + ':' + mm) + ')';
      return toFa(Math.round(ageHr / 24)) + ' روز پیش';
    }
    function subAmountToToman(sub) {
      const amt = Number(sub && sub.amount) || 0;
      const cur = String((sub && sub.currency) || 'IRT').toUpperCase();
      const fx = getFxRates();
      if (cur === 'USD') return fx.usd > 0 ? Math.round(amt * fx.usd) : 0;
      if (cur === 'EUR') return fx.eur > 0 ? Math.round(amt * fx.eur) : 0;
      return Math.round(amt);
    }
    function formatSubOrigPrice(sub) {
      const amt = Number(sub.amount) || 0;
      const cur = String(sub.currency || 'IRT').toUpperCase();
      if (cur === 'EUR') return '€' + amt;
      if (cur === 'USD') return '$' + amt;
      return fmt(amt) + ' ت';
    }
    function getActiveTotalBalance() {
      return (state.accounts || []).filter(a => !a.archived).reduce((s, a) => s + (a.currentBalance || 0), 0);
    }
    function getSubsTotalsToman() {
      const active = getSubs().filter(s => s.active !== false);
      const personalSubs = active.filter(s => !s.companyCovered);
      const companySubs = active.filter(s => !!s.companyCovered);
      const monthly = personalSubs.reduce((s, sub) => s + subAmountToToman(sub), 0);
      const companyMonthly = companySubs.reduce((s, sub) => s + subAmountToToman(sub), 0);
      const totalMonthly = monthly + companyMonthly;
      return { count: active.length, personalCount: personalSubs.length, companyCount: companySubs.length, monthly: monthly, companyMonthly: companyMonthly, totalMonthly: totalMonthly, yearly: monthly * 12, totalYearly: totalMonthly * 12 };
    }
    async function fetchJsonWithTimeout(url, ms) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const t = ctrl ? setTimeout(() => ctrl.abort(), ms || 7000) : null;
      try {
        const res = await fetch(url, ctrl ? { signal: ctrl.signal, cache: 'no-store' } : { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.json();
      } catch (_) {
        return null;
      } finally {
        if (t) clearTimeout(t);
      }
    }
    async function fetchLiveFxFallback() {
      let eurPerUsd = 0;
      const erData = await fetchJsonWithTimeout('https://open.er-api.com/v6/latest/USD', 6000);
      if (erData && erData.rates && Number(erData.rates.EUR) > 0.5 && Number(erData.rates.EUR) < 1.5) {
        eurPerUsd = 1 / Number(erData.rates.EUR);
      }
      if (!eurPerUsd) {
        const ffData = await fetchJsonWithTimeout('https://api.frankfurter.app/latest?from=EUR&to=USD', 6000);
        if (ffData && ffData.rates && Number(ffData.rates.USD) > 0.7 && Number(ffData.rates.USD) < 1.6) {
          eurPerUsd = Number(ffData.rates.USD);
        }
      }
      if (!eurPerUsd) eurPerUsd = 1.085;

      let usdToman = 0;
      let sourceName = 'بازار آزاد';
      const nobi = await fetchJsonWithTimeout('https://api.nobitex.ir/v3/orderbook/USDTIRT', 7000);
      if (nobi && nobi.status === 'ok' && Number(nobi.lastTradePrice) > 0) {
        const p = Number(nobi.lastTradePrice);
        usdToman = p > 500000 ? Math.round(p / 10) : Math.round(p);
        sourceName = 'نوبیتکس';
      }
      if (!isValidFxRateVal(usdToman)) {
        const tl = await fetchJsonWithTimeout('https://api.tetherland.com/currencies', 7000);
        const p = tl && tl.data && tl.data.currencies && tl.data.currencies.USDT && Number(tl.data.currencies.USDT.price);
        if (p > 0) {
          usdToman = p > 500000 ? Math.round(p / 10) : Math.round(p);
          sourceName = 'تترلند';
        }
      }
      if (!isValidFxRateVal(usdToman)) {
        const wal = await fetchJsonWithTimeout('https://api.wallex.ir/v1/markets', 7000);
        const p = wal && wal.result && wal.result.symbols && wal.result.symbols.USDTTMN && wal.result.symbols.USDTTMN.stats && Number(wal.result.symbols.USDTTMN.stats.lastPrice);
        if (p > 0) {
          usdToman = Math.round(p);
          sourceName = 'والکس';
        }
      }
      if (!isValidFxRateVal(usdToman)) return null;
      const eurToman = Math.round(usdToman * eurPerUsd);
      if (!isValidFxRateVal(eurToman)) return null;
      return { usd: usdToman, eur: eurToman, source: sourceName, updatedAt: new Date().toISOString() };
    }
    async function refreshFxRates(manual) {
      if (!navigator.onLine) {
        if (manual) showToast('اینترنت قطع است؛ از آخرین نرخ ذخیره‌شده استفاده می‌شود');
        return;
      }
      const btn = document.querySelector('#fxRateBar .fx-ico-btn');
      if (btn) btn.classList.add('is-spinning');
      if (manual) showToast('در حال دریافت نرخ روز دلار و یورو...');
      try {
        let got = null;
        if (config.apiUrl && config.secretKey) {
          try {
            const json = await callApi('getFxRates', { force: !!manual });
            if (json && json.ok && json.rates && json.rates.usd > 0 && json.rates.eur > 0) {
              const rUsd = Number(json.rates.usd) || 0;
              const rEur = Number(json.rates.eur) || 0;
              if (isValidFxRateVal(rUsd) && isValidFxRateVal(rEur)) {
                got = {
                  usd: Math.round(rUsd),
                  eur: Math.round(rEur),
                  source: json.rates.source || 'بازار آزاد',
                  updatedAt: json.rates.updatedAt || new Date().toISOString()
                };
              }
            }
          } catch (_) {}
        }
        if (!got) {
          got = await fetchLiveFxFallback();
        }
        if (got && isValidFxRateVal(got.usd) && isValidFxRateVal(got.eur)) {
          saveFxRates(got);
          if (manual) showToast('نرخ روز بروز شد (' + got.source + ')');
        } else if (manual) {
          showToast('دریافت خودکار نرخ ناموفق بود؛ از دکمه ویرایش دستی استفاده کن');
        }
      } catch (e) {
        if (manual) showToast('خطا در دریافت نرخ روز؛ می‌توانی نرخ را دستی وارد کنی');
      } finally {
        if (btn) btn.classList.remove('is-spinning');
      }
    }
    function openManualFxPrompt() {
      const fx = getFxRates();
      openJibInputSheet({
        title: 'تنظیم دستی نرخ ارز',
        subtitle: 'نرخ ۱ دلار و ۱ یورو را به تومان وارد کن:',
        value: fx.usd ? String(fx.usd) : '',
        placeholder: 'نرخ دلار (تومان)',
        isMoney: true,
        secondField: {
          label: 'نرخ روز ۱ یورو (تومان)',
          value: fx.eur ? String(fx.eur) : '',
          placeholder: 'نرخ یورو (تومان)',
          isMoney: true
        },
        onConfirm: function(uIn, eIn) {
          let uVal = parseNum(uIn);
          let eVal = parseNum(eIn);
          if (uVal <= 0 && eVal <= 0) return;
          if ((uVal > 1000000 || eVal > 1200000) && confirm('عدد واردشده شبیه ریال است. به تومان تقسیم بر ۱۰ شود؟')) {
            if (uVal > 1000000) uVal = Math.round(uVal / 10);
            if (eVal > 1200000) eVal = Math.round(eVal / 10);
          }
          saveFxRates({
            usd: uVal > 0 ? uVal : fx.usd,
            eur: eVal > 0 ? eVal : fx.eur,
            source: 'دستی',
            updatedAt: new Date().toISOString()
          });
          showToast('نرخ ارز ذخیره و در شیت همگام شد');
        }
      });
    }
    function setSubCurrency(cur) {
      document.getElementById('subCurrency').value = cur;
      document.querySelectorAll('#subCurPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === cur));
      const lbl = document.getElementById('subAmtLbl');
      const inp = document.getElementById('subAmount');
      if (lbl) lbl.textContent = cur === 'EUR' ? 'مبلغ ماهانه (یورو €)' : (cur === 'USD' ? 'مبلغ ماهانه (دلار $)' : 'مبلغ ماهانه (تومان)');
      if (inp) inp.placeholder = cur === 'IRT' ? '500,000' : '19.99';
      updateSubTomanPreview();
    }
    function onSubAmountInput(el) {
      const cur = document.getElementById('subCurrency').value || 'IRT';
      if (cur === 'IRT') formatMoneyInput(el);
      else el.value = toEn(el.value).replace(/[^0-9.]/g, '');
      updateSubTomanPreview();
    }
    function updateSubTomanPreview() {
      const box = document.getElementById('subTomanPreview');
      if (!box) return;
      const cur = document.getElementById('subCurrency').value || 'IRT';
      if (cur === 'IRT') { box.style.display = 'none'; return; }
      const raw = Number(toEn(document.getElementById('subAmount').value || '').replace(/[^0-9.]/g, '')) || 0;
      const fx = getFxRates();
      const rate = cur === 'EUR' ? fx.eur : fx.usd;
      box.style.display = 'block';
      if (rate > 0 && raw > 0) {
        box.textContent = 'معادل تقریبی امروز: ' + fmt(Math.round(raw * rate)) + ' تومان (نرخ ' + (cur === 'EUR' ? 'یورو' : 'دلار') + ': ' + fmt(rate) + ' ت)';
      } else if (rate <= 0) {
        box.textContent = 'برای محاسبه خودکار معادل تومانی، از بخش اشتراک‌ها دکمه «بروزرسانی نرخ» یا «نرخ دستی» را بزن.';
      } else {
        box.textContent = 'نرخ فعلی ' + (cur === 'EUR' ? 'یورو' : 'دلار') + ': ' + fmt(rate) + ' تومان';
      }
    }
    function openSubModal(isEdit) {
      const sel = document.getElementById('subCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = '<option value="">بدون کارت مشخص</option>' + accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      if (!isEdit) {
        document.getElementById('subEditId').value = '';
        document.getElementById('subSheetTitle').textContent = 'افزودن اشتراک ماهانه';
        document.getElementById('subSubmitBtn').textContent = 'ذخیره اشتراک';
        document.getElementById('subTitle').value = '';
        document.getElementById('subAmount').value = '';
        document.getElementById('subRenewDay').value = '1';
        const scEl = document.getElementById('subCompanyCovered'); if (scEl) scEl.checked = false;
        const slEl = document.getElementById('subLocked'); if (slEl) slEl.checked = false;
        setSubCurrency('IRT');
      }
      openSheet('subSheet');
    }
    function editSub(id) {
      const s = getSubs().find(x => x.id === id);
      if (!s) return;
      openSubModal(true);
      document.getElementById('subEditId').value = s.id;
      document.getElementById('subSheetTitle').textContent = 'ویرایش اشتراک';
      document.getElementById('subSubmitBtn').textContent = 'ذخیره تغییرات اشتراک';
      document.getElementById('subTitle').value = s.title || '';
      const cur = s.currency || 'IRT';
      setSubCurrency(cur);
      if (cur === 'IRT') setMoneyInput('subAmount', s.amount || 0);
      else document.getElementById('subAmount').value = String(s.amount || '');
      document.getElementById('subRenewDay').value = String(s.renewDay || 1);
      if (s.card) document.getElementById('subCard').value = s.card;
      const scEl = document.getElementById('subCompanyCovered'); if (scEl) scEl.checked = !!s.companyCovered;
      const slEl = document.getElementById('subLocked'); if (slEl) slEl.checked = !!s.locked;
      updateSubTomanPreview();
    }
    function submitSub(e) {
      e.preventDefault();
      const editId = (document.getElementById('subEditId') || {}).value || '';
      const title = document.getElementById('subTitle').value.trim();
      const cur = document.getElementById('subCurrency').value || 'IRT';
      const rawVal = document.getElementById('subAmount').value;
      const amt = cur === 'IRT' ? parseNum(rawVal) : (Number(toEn(rawVal).replace(/[^0-9.]/g, '')) || 0);
      const renewDay = Math.min(30, Math.max(1, parseInt(toEn(normFa(document.getElementById('subRenewDay').value)), 10) || 1));
      const companyCovered = !!(document.getElementById('subCompanyCovered') && document.getElementById('subCompanyCovered').checked);
      const locked = !!(document.getElementById('subLocked') && document.getElementById('subLocked').checked);
      const rawCard = document.getElementById('subCard').value || '';
      const card = rawCard || (locked ? resolveActiveCardName('') : '');
      if (!title || amt <= 0) return;
      const list = getSubs();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) list[idx] = Object.assign({}, list[idx], { title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered, locked: locked });
        else list.push({ id: editId, title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered, locked: locked, active: true });
      } else {
        list.push({ id: genId('sub'), title: title, amount: amt, currency: cur, renewDay: renewDay, card: card, companyCovered: companyCovered, locked: locked, active: true });
      }
      saveSubs(list);
      renderHome();
      document.getElementById('subEditId').value = '';
      closeSheet('subSheet');
      showToast(editId ? ('اشتراک «' + title + '» ویرایش شد') : ('اشتراک «' + title + '» اضافه و در شیت ذخیره شد'));
    }
    function toggleSubLock(id) {
      const list = getSubs();
      const s = list.find(x => x.id === id);
      if (!s) return;
      s.locked = !s.locked;
      if (s.locked && !s.card) s.card = resolveActiveCardName('');
      saveSubs(list);
      renderHome();
      renderWalletPlanPane();
      showToast(s.locked ? ('اشتراک «' + s.title + '» روی کارت قفل شد') : ('قفل اشتراک «' + s.title + '» برداشته شد'));
    }
    function deleteSub(id) {
      saveSubs(getSubs().filter(s => s.id !== id));
      renderHome();
      showToast('اشتراک حذف شد');
    }
    let subsCalcPeriod = 1;
    let subsExcludedIds = new Set();

    function setSubsCalcPeriod(months) {
      subsCalcPeriod = (months === 12) ? 12 : 1;
      [1, 12].forEach(m => {
        const btn = document.getElementById('subPer' + m);
        if (btn) btn.classList.toggle('active', m === subsCalcPeriod);
      });
      renderWalletSubsPane();
      syncSegForBtn(document.getElementById('subPer' + subsCalcPeriod), true);
    }
    function toggleSubSelect(id) {
      if (subsExcludedIds.has(id)) subsExcludedIds.delete(id);
      else subsExcludedIds.add(id);
      renderWalletSubsPane();
    }
    function toggleSelectAllSubs() {
      const subs = getSubs();
      const allSelected = subs.every(s => !subsExcludedIds.has(s.id));
      if (allSelected) subs.forEach(s => subsExcludedIds.add(s.id));
      else subsExcludedIds.clear();
      renderWalletSubsPane();
    }
    // ---- تاریخچه ماهانه اشتراک (منبع حقیقت) + فیلدهای قدیمی برای سازگاری ----
    const SUB_MONTH_BLANK = { status: 'personal', paidTxId: '', paidAmount: 0, paidCard: '', reimbTxIds: [], reimbAmount: 0, reimbCard: '' };
    function subSyncLegacy(sub) {
      const h = sub.history || {};
      const ym = Object.keys(h).sort().pop() || '';
      const e = ym ? h[ym] : null;
      sub.paidMonth = e ? ym : '';
      sub.lastPaidTxId = e ? (e.paidTxId || '') : '';
      sub.lastPaidAmount = e ? (Number(e.paidAmount) || 0) : 0;
      sub.lastPaidCard = e ? (e.paidCard || '') : '';
      sub.companyDirectPaidMonth = (e && e.status === 'company') ? ym : '';
      const rIds = e && Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      sub.reimbursedMonth = rIds.length ? ym : '';
      sub.reimbursedAmount = e ? (Number(e.reimbAmount) || 0) : 0;
      sub.reimbursedTxIds = rIds;
      sub.reimbursedCard = e ? (e.reimbCard || '') : '';
    }
    function subHistSet(sub, ym, patch) {
      const h = getSubHistory(sub);
      h[ym] = Object.assign({}, SUB_MONTH_BLANK, h[ym] || {}, patch);
      const keys = Object.keys(h).sort();
      while (keys.length > 24) delete h[keys.shift()];
      sub.history = h;
      subSyncLegacy(sub);
    }
    function subHistDel(sub, ym) {
      const h = getSubHistory(sub);
      delete h[ym];
      sub.history = h;
      subSyncLegacy(sub);
    }
    function subMonthEntry(sub, ym) { return getSubHistory(sub)[ym] || null; }

    function subNextUnpaidMonth(sub) {
      const curM = monthKeyFromDate(todayJalali());
      if (!subMonthEntry(sub, curM)) return curM;
      let ym = nextMonthKey(curM);
      let guard = 0;
      while (subMonthEntry(sub, ym) && guard++ < 24) ym = nextMonthKey(ym);
      return ym;
    }
    function toggleSubEarlyLock(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const nextM = nextMonthKey(monthKeyFromDate(todayJalali()));
      if (sub.earlyLockMonth === nextM) {
        sub.earlyLockMonth = '';
        if (sub.earlyLockPrevLocked === false) sub.locked = false;
        delete sub.earlyLockPrevLocked;
        showToast('قفل زودهنگام ماه بعد برای «' + sub.title + '» برداشته شد');
      } else {
        sub.earlyLockPrevLocked = !!sub.locked;
        sub.earlyLockMonth = nextM;
        sub.locked = true;
        if (!sub.card) sub.card = resolveActiveCardName('');
        showToast('مبلغ ماه بعد «' + sub.title + '» روی کارت ' + sub.card + ' قفل شد');
      }
      saveSubs(list);
      renderAll();
    }
    // پرداخت اشتراک از حساب خودم (با پشتیبانی از پرداخت زودهنگام ماه بعد via targetYm)
    function paySubNow(id, mode, targetYm) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const ym = targetYm || subNextUnpaidMonth(sub);
      if (subMonthEntry(sub, ym)) { showToast('این ماه قبلاً پرداخت شده'); return; }
      const toman = subAmountToToman(sub);
      if (toman <= 0) {
        showToast('ابتدا نرخ روز ارز را بروزرسانی یا دستی وارد کن');
        return;
      }
      const acc = resolveActiveCardName(sub.card);
      if (!acc) { showToast('هیچ کارت فعالی نیست؛ ابتدا یک کارت بانکی تعریف کن'); return; }
      const status = sub.companyCovered ? (mode === 'personal' ? 'personal' : 'awaiting') : 'personal';
      const txId = genId('tx');
      const mName = JALALI_MONTHS[Number(ym.split('/')[1]) - 1] || '';
      const ymTag = ym !== curM ? (' (' + mName + ')') : '';
      const note = (status === 'awaiting' ? 'پرداخت اشتراک شرکتی ' : 'تمدید اشتراک ') + sub.title + ymTag + (sub.currency !== 'IRT' ? (' (' + formatSubOrigPrice(sub) + ')') : '');
      enqueueOp('addTransaction', {
        id: txId, date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
        fromAccount: acc, toAccount: '', client: '', amount: toman, notes: note
      }, status === 'awaiting'
        ? ('پرداخت «' + sub.title + '»' + ymTag + ' ثبت شد؛ منتظر بازپرداخت شرکت')
        : ('هزینه اشتراک «' + sub.title + '»' + ymTag + ' (' + fmt(toman) + ' ت) ثبت شد'));
      subHistSet(sub, ym, { status: status, paidTxId: txId, paidAmount: toman, paidCard: acc, reimbTxIds: [], reimbAmount: 0, reimbCard: '' });
      if (sub.earlyLockMonth === ym) sub.earlyLockMonth = '';
      saveSubs(list);
      renderAll();
    }
    function markSubCompanyDirectPaid(id, targetYm) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const ym = targetYm || subNextUnpaidMonth(sub);
      if (subMonthEntry(sub, ym)) return;
      subHistSet(sub, ym, { status: 'company' });
      if (sub.earlyLockMonth === ym) sub.earlyLockMonth = '';
      saveSubs(list);
      renderAll();
      showToast('اشتراک «' + sub.title + '» را شرکت مستقیم پرداخت کرد');
    }
    function undoSubCompanyDirectPaid(id, targetYm) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const ym = targetYm || monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, ym);
      if (e && e.status === 'company') subHistDel(sub, ym);
      saveSubs(list);
      renderAll();
      showToast('وضعیت پرداخت شرکتی لغو شد');
    }
    // شرکت این ماه را نمی‌پردازد → پرداخت، خرج شخصی من می‌شود (و برعکس)
    function setSubCompanyRefusedOn(id) { setSubCompanyRefused(id, true); }
    function setSubCompanyRefusedOff(id) { setSubCompanyRefused(id, false); }
    function setSubCompanyRefused(id, refused) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM);
      if (!e || !e.paidTxId) return;
      if ((e.reimbTxIds || []).length) return showToast('اول بازپرداخت را لغو کن');
      subHistSet(sub, curM, { status: refused ? 'personal' : 'awaiting' });
      saveSubs(list);
      showToast(refused ? ('«' + sub.title + '» این ماه خرج شخصی تو حساب شد') : ('«' + sub.title + '» دوباره منتظر بازپرداخت شرکت است'));
    }
    function applySubReimbursementRecord(subId, amt, txId, cardName) {
      const list = getSubs();
      const sub = list.find(s => s.id === subId);
      if (!sub) return false;
      const h = getSubHistory(sub);
      // آخرین ماهی که من پرداخت کرده‌ام و کامل برنگشته (اولویت با ماه جاری)
      const curM = monthKeyFromDate(todayJalali());
      const open = Object.keys(h).sort().reverse().filter(ym => h[ym].paidTxId && h[ym].status !== 'company' && (Number(h[ym].reimbAmount) || 0) < (Number(h[ym].paidAmount) || 0));
      const ym = open.includes(curM) ? curM : (open[0] || curM);
      const e = h[ym] || {};
      subHistSet(sub, ym, {
        status: 'reimbursed',
        reimbTxIds: (Array.isArray(e.reimbTxIds) ? e.reimbTxIds : []).concat(txId ? [txId] : []),
        reimbAmount: (Number(e.reimbAmount) || 0) + (Number(amt) || 0),
        reimbCard: cardName || e.reimbCard || sub.card || ''
      });
      saveSubs(list);
      return true;
    }

    function undoSubReimburse(id) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const curM = monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, curM);
      if (!e) return;
      const txIds = Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      const exactReimb = Number(e.reimbAmount) || 0;
      subHistSet(sub, curM, { status: sub.companyCovered ? 'awaiting' : 'personal', reimbTxIds: [], reimbAmount: 0, reimbCard: '' });
      saveSubs(list);
      let deletedCount = 0;
      txIds.forEach(tid => {
        if (tid && state.transactions.some(t => t.id === tid)) {
          enqueueOp('deleteTransaction', { id: tid }, '');
          deletedCount++;
        }
      });
      showToast(deletedCount > 0 ? ('بازپرداخت ' + fmt(exactReimb) + ' ت لغو شد؛ دوباره منتظر بازپرداخت شرکت است') : 'وضعیت بازپرداخت لغو شد');
    }

    function unpaySubNow(id, targetYm) {
      const list = getSubs();
      const sub = list.find(s => s.id === id);
      if (!sub) return;
      const ym = targetYm || monthKeyFromDate(todayJalali());
      const e = subMonthEntry(sub, ym) || {};
      const txId = e.paidTxId || '';
      const reimbIds = Array.isArray(e.reimbTxIds) ? e.reimbTxIds.slice() : [];
      const exactAmt = Number(e.paidAmount) || 0;
      const cardName = e.paidCard || sub.card || '';
      const hasTx = txId && state.transactions.some(t => t.id === txId);
      subHistDel(sub, ym);
      saveSubs(list);
      reimbIds.forEach(rid => {
        if (rid && state.transactions.some(t => t.id === rid)) enqueueOp('deleteTransaction', { id: rid }, '');
      });
      if (hasTx) {
        enqueueOp('deleteTransaction', { id: txId }, 'پرداخت لغو شد و عیناً ' + fmt(exactAmt) + ' ت به کارت ' + cardName + ' برگشت');
      } else {
        showToast('وضعیت اشتراک به پرداخت‌نشده برگشت');
      }
    }
    function daysUntilRenewDay(day) {
      const p = parseJalaliParts(todayJalali());
      if (!p) return 0;
      const [jy, jm, jd] = p;
      const want = Math.max(1, Number(day) || 1);
      const curDays = jalaliMonthDays(jy, jm);
      const dCur = Math.min(curDays, want);
      if (dCur >= jd) return dCur - jd;
      const ny = jm === 12 ? jy + 1 : jy, nm = jm === 12 ? 1 : jm + 1;
      const dNext = Math.min(jalaliMonthDays(ny, nm), want);
      return (curDays - jd) + dNext;
    }
    function renderWalletSubsPane() {
      reconcileSubsWithTransactions();
      const kpiBox = document.getElementById('subsSummaryKpis');
      const fxBox = document.getElementById('fxRateBar');
      const listBox = document.getElementById('walletSubsInline');
      const selAllBtn = document.getElementById('btnToggleAllSubs');
      const subs = getSubs();
      const selectedSubs = subs.filter(s => !subsExcludedIds.has(s.id));
      const selMonthly = selectedSubs.reduce((sum, s) => sum + subAmountToToman(s), 0);
      const personalSubs = subs.filter(s => !s.companyCovered);
      const personalMonthly = personalSubs.reduce((sum, s) => sum + subAmountToToman(s), 0);
      const hasCompanySubs = subs.some(s => !!s.companyCovered);
      const perLbl = subsCalcPeriod === 12 ? 'سالانه' : 'ماهانه';
      const fx = getFxRates();

      if (selAllBtn) {
        const allSel = subs.length > 0 && selectedSubs.length === subs.length;
        selAllBtn.textContent = allSel ? 'لغو همه' : 'انتخاب همه';
        selAllBtn.style.display = subs.length > 1 ? '' : 'none';
      }
      if (kpiBox) {
        kpiBox.innerHTML =
          '<div class="kpi-card"><div class="kpi-label">انتخابی (' + toFa(selectedSubs.length) + ' از ' + toFa(subs.length) + ')، ' + perLbl + '</div><div class="kpi-val" style="color:var(--danger);">' + maskAmt(fmt(selMonthly * subsCalcPeriod)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
          '<div class="kpi-card"><div class="kpi-label">' + (hasCompanySubs ? ('سهم شخصی تو، ' + perLbl) : ('جمع کل، ' + perLbl)) + '</div><div class="kpi-val" style="color:var(--warn);">' + maskAmt(fmt(personalMonthly * subsCalcPeriod)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
          (getCompanyReceivable() > 0 ? '<div class="kpi-card" style="grid-column:1/-1;"><div class="kpi-label">طلب از شرکت (پرداخت‌شده، هنوز برنگشته)</div><div class="kpi-val" style="color:var(--primary);">' + maskAmt(fmt(getCompanyReceivable())) + ' <span style="font-size:10px;">تومان</span></div></div>' : '');
      }
      if (fxBox) {
        const fxMeta = fx.usd > 0
          ? ('بروزرسانی: ' + escapeHtml(formatFxTimestampFa(fx.updatedAt)) + (fx.source ? ' • ' + escapeHtml(fx.source) : ''))
          : 'نرخ ارز تنظیم نشده — برای محاسبه خودکار وارد کن';
        fxBox.innerHTML =
          '<div class="fx-inline-row">' +
            '<div class="fx-info-col">' +
              '<div class="fx-vals">' +
                '<span>دلار: <strong>' + (fx.usd > 0 ? (fmt(fx.usd) + ' ت') : 'تنظیم‌نشده') + '</strong></span>' +
                '<span>یورو: <strong>' + (fx.eur > 0 ? (fmt(fx.eur) + ' ت') : 'تنظیم‌نشده') + '</strong></span>' +
              '</div>' +
              '<div class="fx-meta-line">' + fxMeta + '</div>' +
            '</div>' +
            '<div class="fx-icon-acts">' +
              '<button type="button" class="fx-ico-btn" onclick="refreshFxRates(true)" title="به‌روزرسانی نرخ روز" aria-label="به‌روزرسانی نرخ روز"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></button>' +
              '<button type="button" class="fx-ico-btn" onclick="openManualFxPrompt()" title="وارد کردن دستی نرخ" aria-label="وارد کردن دستی نرخ"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>' +
            '</div>' +
          '</div>';
      }
      if (listBox) {
        if (!subs.length) {
          listBox.innerHTML = '<div class="card empty-state" style="padding:18px;">هنوز اشتراکی ثبت نکردی (مثلاً اینترنت، باشگاه، فضای ابری ۱۹.۹۹ دلار).</div>';
          return;
        }
        const curM = monthKeyFromDate(todayJalali());
        listBox.innerHTML = '<div class="tx-group-box">' + subs.map(s => {
          const toman = subAmountToToman(s);
          const periodAmt = toman * subsCalcPeriod;
          const isFx = s.currency && s.currency !== 'IRT';
          const me = subMonthEntry(s, curM);
          const st = me ? (me.status === 'personal' || me.status === 'company' ? me.status : ((Number(me.reimbAmount) || 0) > 0 ? 'reimbursed' : 'awaiting')) : '';
          const paidAmt = me ? (Number(me.paidAmount) || toman) : 0;
          const reimbAmt = me ? (Number(me.reimbAmount) || 0) : 0;
          const netCost = Math.max(0, paidAmt - reimbAmt);
          const isSel = !subsExcludedIds.has(s.id);
          const dLeft = daysUntilRenewDay(s.renewDay);
          const renewTxt = dLeft === 0 ? 'تمدید امروز!' : (toFa(dLeft) + ' روز تا تمدید');
          const B = (lbl, fn, col) => '<button type="button" class="mini-btn"' + (col ? ' style="color:' + col + ';"' : '') + ' onclick="' + fn + '(\'' + s.id + '\')">' + lbl + '</button>';
          const BX = (lbl, code) => '<button type="button" class="mini-btn btn-unpaid-red" onclick="' + code + '">' + lbl + '</button>';
          const sid = "'" + s.id + "'";

          let statusPill = '', subDetailLine = '', primaryBtns = '';
          if (!st) {
            subDetailLine = 'روز ' + toFa(s.renewDay || 1) + ' (' + renewTxt + ')' + (s.card ? ('، ' + escapeHtml(s.card)) : '');
            primaryBtns = s.companyCovered
              ? '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  B('شرکت پرداخت کرد', 'markSubCompanyDirectPaid', 'var(--primary)') +
                  '<button type="button" class="mini-btn" style="color:var(--success);" onclick="paySubNow(' + sid + ',\'awaiting\')">من پرداختم، شرکت برمی‌گرداند</button>' +
                  '<button type="button" class="mini-btn" onclick="paySubNow(' + sid + ',\'personal\')">شرکت نمی‌پردازد</button>' +
                '</div>'
              : '<button type="button" class="mini-btn" style="color:var(--success);" onclick="paySubNow(' + sid + ')">پرداخت شد</button>';
          } else if (st === 'company') {
            statusPill = '<span class="sub-reimb-pill">شرکت پرداخت کرد</span>';
            subDetailLine = '<span style="color:var(--primary);font-weight:600;">شرکت مستقیم پرداخت کرد</span>';
            primaryBtns = BX('لغو', 'undoSubCompanyDirectPaid(' + sid + ')');
          } else if (st === 'awaiting') {
            statusPill = '<span class="sub-partial-pill">منتظر بازپرداخت</span>';
            subDetailLine = 'پرداخت ' + maskAmt(fmt(paidAmt)) + ' ت از ' + escapeHtml(me.paidCard || s.card || '') + '، <span style="color:var(--primary);">منتظر بازپرداخت</span>';
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="openReimburseModal(\'sub\',' + sid + ')">بازپرداخت رسید</button>' +
              B('شرکت نمی‌پردازد', 'setSubCompanyRefusedOn') +
              BX('لغو پرداخت', 'unpaySubNow(' + sid + ')') + '</div>';
          } else if (st === 'reimbursed') {
            statusPill = netCost === 0 ? '<span class="sub-reimb-pill">بازپرداخت شد</span>' : '<span class="sub-partial-pill">سهم تو: ' + maskAmt(fmt(netCost)) + ' ت</span>';
            subDetailLine = netCost === 0
              ? maskAmt(fmt(reimbAmt)) + ' ت به ' + escapeHtml(me.reimbCard || me.paidCard || s.card || 'کارت') + ' برگشت'
              : 'پرداخت ' + maskAmt(fmt(paidAmt)) + ' ت، بازپرداخت ' + maskAmt(fmt(reimbAmt)) + ' ت، منتظر ' + maskAmt(fmt(netCost)) + ' ت دیگر';
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              (netCost > 0 ? '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="openReimburseModal(\'sub\',' + sid + ')">بازپرداخت بقیه</button>' : '') +
              BX('لغو بازپرداخت', 'undoSubReimburse(' + sid + ')') + '</div>';
          } else {
            statusPill = '<span style="font-size:10.5px;color:var(--success);font-weight:700;">پرداخت شد</span>';
            subDetailLine = 'خرج تو: ' + maskAmt(fmt(paidAmt)) + ' ت از ' + escapeHtml(me.paidCard || s.card || '') + (s.companyCovered ? '، شرکت این ماه نپرداخت' : '');
            primaryBtns = '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
              (s.companyCovered ? B('شرکت بالاخره برمی‌گرداند', 'setSubCompanyRefusedOff', 'var(--primary)') : '') +
              BX('پرداخت نشده', 'unpaySubNow(' + sid + ')') + '</div>';
          }

          const nextM = nextMonthKey(curM);
          if (subMonthEntry(s, nextM)) {
            const _nmLbl = JALALI_MONTHS[Number(nextM.split('/')[1]) - 1] || nextM;
            subDetailLine += ' · <span style="color:var(--success);font-weight:600;">' + escapeHtml(_nmLbl) + ' پیش‌پرداخت شد</span>';
          }
          const isSubLockedNow = s.active !== false && !!s.locked && isCardActiveName(s.card) && (!me || ((getActiveLockMonth() !== curM || s.earlyLockMonth === nextM) && !subMonthEntry(s, nextM)));
          return '<div class="row-card fintech-item">' +
            '<div class="fintech-item-top" style="align-items:center;">' +
              '<div class="fintech-item-main" style="align-items:center;">' +
                '<button type="button" class="sub-check-btn' + (isSel ? ' checked' : '') + '" onclick="event.stopPropagation(); toggleSubSelect(\'' + escJsAttr(s.id) + '\')" title="محاسبه در جمع انتخابی"></button>' +
                '<div class="fintech-item-body tappable-body" onclick="openSubActionSheet(\'' + escJsAttr(s.id) + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + escapeHtml(s.title) + '</span>' +
                    (isFx ? '<span class="sub-cur-badge">' + escapeHtml(formatSubOrigPrice(s)) + '</span>' : '') +
                    (s.companyCovered ? '<span class="sub-co-tag">شرکتی</span>' : '') +
                    (isSubLockedNow ? LOCK_ICON_SVG : '') +
                    statusPill +
                  '</div>' +
                  '<div class="fintech-item-sub">' + subDetailLine + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="task-row-end">' +
                '<div class="fintech-item-amt" style="color:' + (me ? 'var(--muted)' : 'var(--text)') + ';">' + (toman > 0 ? ((isFx ? '≈ ' : '') + maskAmt(fmt(toman)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span>') : '<button type="button" class="fx-missing-btn" onclick="switchView(\'settings\')">نرخ دلار وارد نشده</button>') + '</div>' +
                '<div class="row-more-wrap">' +
                  '<button type="button" class="row-more-btn" aria-label="گزینه‌های اشتراک" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                  '<div class="row-more-menu">' +
                    '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); openSubActionSheet(\'' + escJsAttr(s.id) + '\')">ثبت پرداخت / وضعیت</button>' +
                    '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); toggleSubLock(\'' + escJsAttr(s.id) + '\')">' + (s.locked ? 'باز کردن قفل' : 'قفل روی کارت') + '</button>' +
                    '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); editSub(\'' + escJsAttr(s.id) + '\')">ویرایش</button>' +
                    '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteSub(\'' + escJsAttr(s.id) + '\')">حذف</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';
      }
    }


    function openSubActionSheet(id) {
      const s = getSubs().find(x => x.id === id);
      if (!s) return;
      const curM = monthKeyFromDate(todayJalali());
      const nextM = nextMonthKey(curM);
      const nextUnpaid = subNextUnpaidMonth(s);
      const nextUnpaidName = JALALI_MONTHS[Number(nextUnpaid.split('/')[1]) - 1] || nextUnpaid;
      const me = subMonthEntry(s, curM);
      const st = me ? (me.status === 'personal' || me.status === 'company' ? me.status : ((Number(me.reimbAmount) || 0) > 0 ? 'reimbursed' : 'awaiting')) : '';
      const toman = subAmountToToman(s);
      const paidAmt = me ? (Number(me.paidAmount) || toman) : 0;
      const reimbAmt = me ? (Number(me.reimbAmount) || 0) : 0;
      const netCost = Math.max(0, paidAmt - reimbAmt);
      const idJs = escJsAttr(s.id);
      const dLeft = daysUntilRenewDay(s.renewDay);
      const renewTxt = dLeft === 0 ? 'تمدید امروز' : (toFa(dLeft) + ' روز تا تمدید');
      document.getElementById('basTitle').textContent = 'اشتراک ' + (s.title || '');
      let statusTxt = 'روز ' + toFa(s.renewDay || 1) + ' هر ماه · ' + renewTxt;
      let statusCol = 'var(--muted)';
      let acts = '';
      if (!st) {
        if (s.companyCovered) {
          acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); markSubCompanyDirectPaid(\'' + idJs + '\')">شرکت مستقیم پرداخت کرد</button>';
          acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); paySubNow(\'' + idJs + '\',\'awaiting\')">من پرداختم، شرکت برمی‌گرداند</button>';
          acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); paySubNow(\'' + idJs + '\',\'personal\')">من پرداختم (شرکت نمی‌پردازد)</button>';
        } else {
          acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); paySubNow(\'' + idJs + '\')">پرداخت این ماه + کسر از کارت</button>';
        }
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); toggleSubLock(\'' + idJs + '\')">' + (s.locked ? 'برداشتن قفل از کارت' : 'قفل مبلغ روی کارت') + '</button>';
      } else {
        if (st === 'company') {
          statusTxt = 'این ماه توسط شرکت پرداخت شد';
          statusCol = 'var(--primary)';
          acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); undoSubCompanyDirectPaid(\'' + idJs + '\')">لغو وضعیت پرداخت شرکتی</button>';
        } else if (st === 'awaiting') {
          statusTxt = 'پرداخت‌شده توسط تو · منتظر بازپرداخت شرکت';
          statusCol = 'var(--primary)';
          acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); openReimburseModal(\'sub\',\'' + idJs + '\')">بازپرداخت شرکت رسید</button>';
          acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); setSubCompanyRefusedOn(\'' + idJs + '\')">شرکت نمی‌پردازد (خرج شخصی)</button>';
          acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); unpaySubNow(\'' + idJs + '\')">لغو پرداخت این ماه</button>';
        } else if (st === 'reimbursed') {
          statusTxt = netCost === 0 ? 'بازپرداخت کامل دریافت شد' : ('بازپرداخت جزئی · مانده ' + maskAmt(fmt(netCost)) + ' ت');
          statusCol = 'var(--success)';
          if (netCost > 0) acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); openReimburseModal(\'sub\',\'' + idJs + '\')">ثبت بازپرداخت بقیه</button>';
          acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); undoSubReimburse(\'' + idJs + '\')">لغو بازپرداخت</button>';
        } else {
          statusTxt = 'این ماه پرداخت شد (' + maskAmt(fmt(paidAmt)) + ' ت)';
          statusCol = 'var(--success)';
          if (s.companyCovered) acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); setSubCompanyRefusedOff(\'' + idJs + '\')">شرکت بالاخره برمی‌گرداند</button>';
          acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); unpaySubNow(\'' + idJs + '\')">لغو پرداخت این ماه</button>';
        }
        // Early pay status, exact undo for early-paid month, + early pay / manual early lock
        const nextEntry = subMonthEntry(s, nextM);
        const nextMName = JALALI_MONTHS[Number(nextM.split('/')[1]) - 1] || nextM;
        if (nextEntry) {
          statusTxt += ' · ' + nextMName + ' هم پیش‌پرداخت شد';
          if (nextEntry.status === 'company') {
            acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); undoSubCompanyDirectPaid(\'' + idJs + '\',\'' + escJsAttr(nextM) + '\')">لغو پیش‌پرداخت شرکتی ' + escapeHtml(nextMName) + '</button>';
          } else {
            acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); unpaySubNow(\'' + idJs + '\',\'' + escJsAttr(nextM) + '\')">لغو پیش‌پرداخت ' + escapeHtml(nextMName) + '</button>';
          }
        }
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); paySubNow(\'' + idJs + '\',\'' + (s.companyCovered ? 'awaiting' : 'personal') + '\',\'' + escJsAttr(nextUnpaid) + '\')">پرداخت زودهنگام ' + escapeHtml(nextUnpaidName) + '</button>';
        if (!nextEntry) {
          const isEarlyLocked = s.earlyLockMonth === nextM;
          acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); toggleSubEarlyLock(\'' + idJs + '\')">' + (isEarlyLocked ? 'برداشتن قفل زودهنگام ماه بعد' : 'قفل زودهنگام روی کارت برای ماه بعد') + '</button>';
        }
      }
      document.getElementById('basBody').innerHTML =
        '<div class="bcd-hero">' +
          '<div class="bcd-bal" style="color:var(--text);">' + (toman > 0 ? (maskAmt(fmt(toman)) + ' <span style="font-size:12px;color:var(--muted);">تومان</span>') : 'نرخ ارز تنظیم‌نشده') + '</div>' +
          '<div class="row-sub" style="margin-top:4px;">' + (s.card ? ('کارت ' + escapeHtml(s.card) + ' • ') : '') + (s.companyCovered ? 'اشتراک شرکتی' : 'اشتراک شخصی') + '</div>' +
          '<div class="row-sub" style="margin-top:4px;color:' + statusCol + ';font-weight:700;">' + escapeHtml(statusTxt) + '</div>' +
        '</div>' +
        '<div class="bas-btn-stack">' +
          acts +
          '<div class="btn-row" style="margin-top:4px;">' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); editSub(\'' + idJs + '\')">ویرایش</button>' +
            '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); deleteSub(\'' + idJs + '\')">حذف</button>' +
          '</div>' +
        '</div>';
      openSheet('billActionSheet');
    }

    function getSpendableLockedTotal() {
      let sum = 0;
      (state.accounts || []).filter(a => !a.archived && isCardIncludedInDaily(a)).forEach(a => {
        sum += getLockedForCard(a.name);
      });
      return sum;
    }

    function getUpcomingUnlockedUntil(targetDateStr) {
      const today = todayJalali();
      const tEnd = jalaliToApproxDays(targetDateStr) || 9999999;
      let total = 0;
      const curM = monthKeyFromDate(today);
      // 1. اقساط پرداخت‌نشده و قفل‌نشده که تا روز هدف سررسید دارند
      getLockedBills().forEach(b => {
        if (b.locked !== false || billIsFinished(b)) return;
        const inf = billDueInfo(b);
        if (inf && !inf.paid && inf.dueDate) {
          const dd = jalaliToApproxDays(inf.dueDate);
          if (dd && dd <= tEnd) total += (Number(b.amount) || 0);
        }
      });
      // 2. اشتراک‌های شخصی فعال و قفل‌نشده که این ماه پرداخت نشده‌اند و تا روز هدف سررسید دارند
      const pToday = parseJalaliParts(today) || [1405, 1, 1];
      getSubs().forEach(s => {
        if (s.active === false || s.companyCovered || s.locked || subMonthEntry(s, curM)) return;
        const rDay = Math.min(jalaliMonthDays(pToday[0], pToday[1]), Math.max(1, Number(s.renewDay) || 1));
        const rDate = pToday[0] + '/' + String(pToday[1]).padStart(2, '0') + '/' + String(rDay).padStart(2, '0');
        const dd = jalaliToApproxDays(rDate);
        if (dd && dd <= tEnd) total += subAmountToToman(s);
      });
      // 3. یادآورهای مبلغ‌دار باز و قفل‌نشده تا روز هدف (غیرتکراری با اقساط)
      getReminders().forEach(r => {
        if (r.done || r.locked || !(Number(r.amount) > 0) || !r.dueDate || remMergedIntoBill(r)) return;
        const dd = jalaliToApproxDays(r.dueDate);
        if (dd && dd <= tEnd) total += (Number(r.amount) || 0);
      });
      return total;
    }

    function computeDailyAllowance() {
      const today = todayJalali();
      const p = parseJalaliParts(today) || [1405, 1, 1];
      const sc = getSalaryConfig();
      const payDay = sc && sc.payDay >= 1 && sc.payDay <= 30 ? Number(sc.payDay) : 0;
      const mDays = jalaliMonthDays(p[0], p[1]);
      let daysLeft = Math.max(1, mDays - p[2] + 1);
      let targetLbl = 'تا پایان ماه';
      let cycleStart = p[0] + '/' + String(p[1]).padStart(2, '0') + '/01';
      let cycleEnd = p[0] + '/' + String(p[1]).padStart(2, '0') + '/' + String(mDays).padStart(2, '0');
      let cycleDaysTotal = mDays;
      let cycleDaysPassed = p[2];

      if (payDay > 0) {
        if (payDay > p[2]) {
          const prevM = p[1] === 1 ? 12 : (p[1] - 1);
          const prevY = p[1] === 1 ? (p[0] - 1) : p[0];
          const prevDays = jalaliMonthDays(prevY, prevM);
          const sDay = Math.min(prevDays, payDay);
          cycleStart = prevY + '/' + String(prevM).padStart(2, '0') + '/' + String(sDay).padStart(2, '0');
          cycleEnd = p[0] + '/' + String(p[1]).padStart(2, '0') + '/' + String(Math.min(mDays, payDay)).padStart(2, '0');
          daysLeft = Math.max(1, payDay - p[2]);
          cycleDaysPassed = Math.max(1, (prevDays - sDay) + p[2]);
          cycleDaysTotal = Math.max(1, cycleDaysPassed + daysLeft);
        } else {
          const nextM = p[1] === 12 ? 1 : (p[1] + 1);
          const nextY = p[1] === 12 ? (p[0] + 1) : p[0];
          const nextDays = jalaliMonthDays(nextY, nextM);
          const eDay = Math.min(nextDays, payDay);
          cycleStart = p[0] + '/' + String(p[1]).padStart(2, '0') + '/' + String(Math.min(mDays, payDay)).padStart(2, '0');
          cycleEnd = nextY + '/' + String(nextM).padStart(2, '0') + '/' + String(eDay).padStart(2, '0');
          daysLeft = Math.max(1, (mDays - p[2]) + eDay);
          cycleDaysPassed = Math.max(1, p[2] - payDay + 1);
          cycleDaysTotal = Math.max(1, cycleDaysPassed + daysLeft - 1);
        }
        targetLbl = 'تا حقوق بعدی (روز ' + toFa(payDay) + ')';
      }

      const baseBal = getSpendableBaseBalance();
      const lockedOnSpendable = getSpendableLockedTotal();
      const upcomingUnlocked = getUpcomingUnlockedUntil(cycleEnd);
      const savingsTarget = Math.max(0, Number(sc && sc.monthlySavingsTarget) || 0);
      const spendCap = Math.max(0, Number(sc && sc.monthlySpendCap) || 0);
      const spendableAfterSavings = Math.max(0, baseBal - lockedOnSpendable - upcomingUnlocked - savingsTarget);

      const dailyAccSet = new Set((state.accounts || []).filter(a => !a.archived && isCardIncludedInDaily(a)).map(a => a.name));
      const isDailyTx = x => (x.type === 'هزینه' ? (!x.fromAccount || dailyAccSet.has(x.fromAccount)) : (!x.toAccount || dailyAccSet.has(x.toAccount)));
      const todayTxs = (state.transactions || []).filter(x => x.date === today && isDailyTx(x));
      const todaySpent = netExpenseOf(todayTxs);

      const cycleTxs = (state.transactions || []).filter(x => {
        const dt = normalizeDateStr(x.date);
        return dt && dt >= cycleStart && dt <= today && isDailyTx(x);
      });
      const cycleSpent = netExpenseOf(cycleTxs);
      const cycleSpentBeforeToday = Math.max(0, cycleSpent - todaySpent);
      const capRemaining = spendCap > 0 ? Math.max(0, spendCap - cycleSpent) : 0;
      const capRemainingStart = spendCap > 0 ? Math.max(0, spendCap - cycleSpentBeforeToday) : 0;
      const spendable = spendCap > 0 ? Math.min(spendableAfterSavings, capRemaining) : spendableAfterSavings;
      const poolStartOfDay = spendCap > 0
        ? Math.min(spendableAfterSavings + todaySpent, capRemainingStart)
        : (spendableAfterSavings + todaySpent);
      const dailyQuota = Math.max(0, Math.floor(poolStartOfDay / daysLeft));
      const todayRemaining = dailyQuota - todaySpent;

      return {
        daily: dailyQuota,
        remaining: todayRemaining,
        todaySpent: todaySpent,
        daysLeft: daysLeft,
        spendable: spendable,
        upcomingUnlocked: upcomingUnlocked,
        savingsTarget: savingsTarget,
        spendCap: spendCap,
        cycleSpent: cycleSpent,
        capRemaining: capRemaining,
        targetLbl: targetLbl,
        cycleStart: cycleStart,
        cycleEnd: cycleEnd,
        cycleDaysTotal: cycleDaysTotal,
        cycleDaysPassed: cycleDaysPassed
      };
    }
    function renderMonthlyBillsReportCard() {
      const box = document.getElementById('monthlyBillsReportCard');
      if (!box) return;
      const bills = getLockedBills();
      if (!bills.length) { box.innerHTML = ''; return; }
      const curM = monthKeyFromDate(todayJalali());
      let paidCount = 0, paidSum = 0, remCount = 0, remSum = 0;
      bills.forEach(b => {
        if (!billActiveIn(b, curM) && !isBillPaid(b, curM)) return;
        if (isBillPaid(b, curM)) {
          paidCount++;
          paidSum += (b.paidAmounts && Number(b.paidAmounts[curM]) > 0) ? Number(b.paidAmounts[curM]) : (Number(b.amount) || 0);
        } else {
          remCount++;
          const part = billPaidPartialForMonth(b, curM);
          paidSum += part;
          remSum += billRemainingForMonth(b, curM);
        }
      });
      if (!paidCount && !remCount) { box.innerHTML = ''; return; }
      const totalAmt = paidSum + remSum;
      const pct = totalAmt > 0 ? Math.min(100, Math.round((paidSum / totalAmt) * 100)) : 0;
      box.innerHTML = '<div class="card v55-card">' +
        '<div class="v55-card-head">' +
          '<h3 class="sec-title" style="margin:0;display:flex;align-items:center;gap:6px;">گزارش اقساط این ماه <button type="button" class="info-tip-btn" aria-label="راهنما" onclick="event.stopPropagation(); toggleInfoTip(this, \'مجموع اقساط پرداخت‌شده و باقی‌مانده در ماه جاری (با احتساب پرداخت‌های جزئی و مبالغ متفاوت هر ماه).\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></button></h3>' +
          '<span class="v55-tag">' + toFa(paidCount) + ' از ' + toFa(paidCount + remCount) + '</span>' +
        '</div>' +
        '<div class="v55-fc-stats">' +
          '<div class="v55-fc-stat"><span>پرداخت‌شده</span><strong class="v55-pos">' + maskAmt(fmt(paidSum)) + ' ت</strong></div>' +
          '<div class="v55-fc-stat"><span>باقی‌مانده این ماه</span><strong class="' + (remSum > 0 ? 'v55-neg' : '') + '">' + maskAmt(fmt(remSum)) + ' ت</strong></div>' +
        '</div>' +
        '<div class="goal-bar-track" style="margin-top:8px;"><div class="goal-bar-fill" style="width:' + pct + '%;background:var(--success);"></div></div>' +
      '</div>';
    }
    function renderDailyAllowanceCard() {
      renderMonthlyBillsReportCard();
      if (typeof renderWeeklySummaryCard === 'function') renderWeeklySummaryCard();
      const box = document.getElementById('dailyAllowanceCard');
      if (!box) return;
      const info = computeDailyAllowance();
      if (!(info.spendCap > 0)) {
        box.innerHTML = '';
        return;
      }
      const capPct = Math.min(100, Math.round((info.cycleSpent / Math.max(1, info.spendCap)) * 100));
      const isOverCap = info.cycleSpent > info.spendCap;
      const fillColor = isOverCap ? 'var(--danger)' : (capPct >= 82 ? 'var(--warn)' : 'var(--primary)');
      const dailyEst = Math.max(0, Math.floor(info.capRemaining / Math.max(1, info.daysLeft)));
      const plainSentence = isOverCap
        ? ('از سقف ' + maskAmt(fmtCompact(info.spendCap)) + ' تومانی این ماه ' + maskAmt(fmtCompact(info.cycleSpent - info.spendCap)) + ' بیشتر خرج شده.')
        : (maskAmt(fmtCompact(info.cycleSpent)) + ' از ' + maskAmt(fmtCompact(info.spendCap)) + ' سقف این ماه خرج شده — ' + maskAmt(fmtCompact(info.capRemaining)) + ' باقی‌مونده (حدود ' + maskAmt(fmtCompact(dailyEst)) + ' در روز)');
      box.innerHTML =
        '<div class="daily-allow-card" style="display:block;cursor:pointer;" onclick="openDailyBudgetSheet()">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<span style="font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">سقف خرج این ماه ' +
              '<button type="button" class="info-tip-btn" aria-label="راهنما" onclick="event.stopPropagation(); toggleInfoTip(this, \'این نوار فقط وقتی فعال است که در تنظیمات یا با دستیار صوتی سقف خرج ماهانه تعیین کرده باشید.\')">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
              '</button>' +
            '</span>' +
            '<strong style="font-size:12.5px;color:' + fillColor + ';font-variant-numeric:tabular-nums;">' + toFa(capPct) + '٪</strong>' +
          '</div>' +
          '<div class="hero-cap-bar"><div class="hero-cap-fill" style="width:' + capPct + '%;background:' + fillColor + ';"></div></div>' +
          '<div style="font-size:11.5px;color:var(--muted);margin-top:8px;line-height:1.6;">' + plainSentence + '</div>' +
        '</div>';
    }

    
    // ==================== v39: قرض و دنگ، باکس بلوبانک، لمس کارت، خرج‌های پرتکرار و کپی متن فاکتور ====================
    const DEBTS_KEY = 'cutkif_debts_v1';
    const TRIPS_KEY = 'cutkif_trips_v1';
    let filterTxBucket = '';
    let activeDebtsSubTab = 'persons'; // 'persons' | 'trips'
    let activeDebtPersonKey = '';
    let activeTripId = '';
    let activePersonSheetTab = 'open';
    let activeTripDetailTab = 'settle';
    let activeDongExportTitle = 'Jib-Dong.png';

    function getDebts() { return getActiveSectionArray(DEBTS_KEY); }
    function saveDebts(arr) {
      const full = saveMergedSectionArray(DEBTS_KEY, arr);
      queueCloudExtrasSync('debts', full);
      if (typeof renderWalletDebtsPane === 'function') renderWalletDebtsPane();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      if (activeDebtPersonKey && document.getElementById('debtPersonSheet') && document.getElementById('debtPersonSheet').classList.contains('open')) {
        renderDebtPersonSheet();
      }
    }
    function getTrips() { return getActiveSectionArray(TRIPS_KEY); }
    function saveTrips(arr) {
      saveMergedSectionArray(TRIPS_KEY, arr);
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderWalletDebtsPane === 'function') renderWalletDebtsPane();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      if (activeTripId && document.getElementById('tripDetailSheet') && document.getElementById('tripDetailSheet').classList.contains('open')) {
        renderTripDetailSheet();
      }
    }

    const DEBTS_SUB_KEY = 'jib_debts_subtab_v1';
    try {
      const _savedDSub = localStorage.getItem(DEBTS_SUB_KEY);
      if (_savedDSub === 'trips' || _savedDSub === 'persons') activeDebtsSubTab = _savedDSub;
    } catch (e) {}
    let showSettledPersonsArchive = false;
    let showSettledTripsArchive = false;
    function toggleSettledPersonsArchive() {
      showSettledPersonsArchive = !showSettledPersonsArchive;
      renderWalletDebtsPane();
    }
    function toggleSettledTripsArchive() {
      showSettledTripsArchive = !showSettledTripsArchive;
      renderWalletDebtsPane();
    }
    function setDebtsSubTab(tab) {
      activeDebtsSubTab = tab === 'trips' ? 'trips' : 'persons';
      try { localStorage.setItem(DEBTS_SUB_KEY, activeDebtsSubTab); } catch (e) {}
      renderWalletDebtsPane();
    }
    function deletePersonAllDebts(personKey) {
      const prev = JSON.parse(JSON.stringify(getDebts()));
      const next = prev.filter(d => normPersonKey(d.person) !== personKey);
      if (next.length === prev.length) return;
      saveDebts(next);
      closeSheet('debtPersonSheet');
      renderHome();
      renderHomeDueBanner();
      renderWalletDebtsPane();
      showUndo('حساب این شخص حذف شد', () => {
        saveDebts(prev);
        renderHome();
        renderHomeDueBanner();
        renderWalletDebtsPane();
      });
    }
    function settlePersonAllToday(personKey) {
      const prev = JSON.parse(JSON.stringify(getDebts()));
      const list = getDebts();
      const today = todayJalali();
      let cnt = 0;
      list.forEach(d => {
        if (!d.settled && normPersonKey(d.person) === personKey) {
          d.settled = true;
          d.locked = false;
          d.settledDate = today;
          cnt++;
        }
      });
      if (!cnt) return;
      saveDebts(list);
      renderHome();
      renderHomeDueBanner();
      renderWalletDebtsPane();
      renderDebtPersonSheet();
      showUndo(toFa(cnt) + ' مورد با تاریخ امروز تسویه شد', () => {
        saveDebts(prev);
        renderHome();
        renderHomeDueBanner();
        renderWalletDebtsPane();
        renderDebtPersonSheet();
      });
    }
    function onPlanDebtsAddClick() {
      if (activeDebtsSubTab === 'trips') openTripModal();
      else openDebtModal();
    }

    function normPersonKey(name) {
      return normFa(String(name || '').trim()).replace(/\s+/g, ' ').trim();
    }
    function groupDebtsByPerson(allDebts) {
      const map = new Map();
      (allDebts || []).forEach(d => {
        if (!d || !d.person) return;
        const key = normPersonKey(d.person);
        if (!key) return;
        if (!map.has(key)) {
          map.set(key, { key, name: d.person.trim(), openItems: [], settledItems: [], owedToMe: 0, owedByMe: 0, net: 0, anyLocked: false });
        }
        const g = map.get(key);
        g.name = d.person.trim() || g.name;
        const amt = Number(d.amount) || 0;
        if (d.settled) {
          g.settledItems.push(d);
        } else {
          g.openItems.push(d);
          if (d.type === 'owed_to_me') g.owedToMe += amt;
          else {
            g.owedByMe += amt;
            if (d.locked) g.anyLocked = true;
          }
        }
      });
      const out = [];
      map.forEach(g => {
        g.net = g.owedToMe - g.owedByMe;
        out.push(g);
      });
      return out;
    }

    function updateDebtCardWrap() {
      const mode = (document.getElementById('debtCardMode') || {}).value || 'apply';
      const type = (document.getElementById('debtType') || {}).value || 'owed_to_me';
      const locked = type === 'owed_by_me' && !!(document.getElementById('debtLocked') && document.getElementById('debtLocked').checked);
      const wrap = document.getElementById('debtCardWrap');
      if (wrap) wrap.style.display = (mode === 'apply' || locked) ? '' : 'none';
    }
    function setDebtType(val) {
      document.getElementById('debtType').value = val;
      document.querySelectorAll('#debtTypePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      const lockRow = document.getElementById('debtLockRow');
      const lockChk = document.getElementById('debtLocked');
      if (lockRow) lockRow.style.display = val === 'owed_by_me' ? '' : 'none';
      if (lockChk && val !== 'owed_by_me') lockChk.checked = false;
      const splitWrap = document.getElementById('debtDongSplitWrap');
      if (splitWrap) splitWrap.style.display = val === 'dong_split' ? '' : 'none';
      const lbl = document.getElementById('debtDueDateLbl');
      if (lbl) lbl.textContent = val === 'owed_by_me' ? 'تاریخ سررسید (اختیاری)' : 'تاریخ بازگشت (اختیاری)';
      updateDebtDongPreview();
      updateDebtCardWrap();
    }
    function updateDebtDongPreview() {
      const prev = document.getElementById('debtDongSharePreview');
      if (!prev) return;
      const total = parseNum((document.getElementById('debtAmount') || {}).value || '0');
      const cnt = Math.max(2, parseInt(toEn((document.getElementById('debtDongPeople') || {}).value || '2'), 10) || 2);
      const share = total > 0 ? Math.round(total / cnt) : 0;
      prev.textContent = fmt(share) + ' تومان';
    }
    function setDebtCardMode(val) {
      document.getElementById('debtCardMode').value = val;
      document.querySelectorAll('#debtCardModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      updateDebtCardWrap();
    }
    function populateDebtPersonSuggestions() {
      const dl = document.getElementById('debtPersonSuggestions');
      if (!dl) return;
      const names = [];
      const seen = new Set();
      getDebts().forEach(d => {
        const k = normPersonKey(d.person);
        if (k && !seen.has(k)) { seen.add(k); names.push(d.person.trim()); }
      });
      dl.innerHTML = names.map(n => '<option value="' + escapeHtml(n) + '"></option>').join('');
    }
    function openDebtModal(editId, prefillPerson, defaultType) {
      const sel = document.getElementById('debtCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      populateDebtPersonSuggestions();
      const modeWrap = document.getElementById('debtCardModeWrap');
      const titleEl = document.getElementById('debtSheetTitle');
      const existing = editId ? getDebts().find(x => x.id === editId) : null;
      const dateInp = document.getElementById('debtDate');
      if (existing) {
        document.getElementById('debtEditId').value = existing.id;
        document.getElementById('debtPerson').value = existing.person || '';
        setMoneyInput('debtAmount', existing.amount || 0);
        document.getElementById('debtNotes').value = existing.notes || '';
        if (dateInp) dateInp.value = existing.date || todayJalali();
        const dd = document.getElementById('debtDueDate'); if (dd) dd.value = existing.dueDate || '';
        setDebtType(existing.type || 'owed_to_me');
        const dl = document.getElementById('debtLocked'); if (dl) dl.checked = (existing.type === 'owed_by_me') && !!existing.locked;
        if (sel && existing.card) sel.value = existing.card;
        setDebtCardMode('existing');
        if (modeWrap) modeWrap.style.display = 'none';
        if (titleEl) titleEl.textContent = 'ویرایش قرض یا دنگ شخصی';
        updateDebtCardWrap();
      } else {
        document.getElementById('debtEditId').value = '';
        document.getElementById('debtPerson').value = prefillPerson || '';
        document.getElementById('debtAmount').value = '';
        document.getElementById('debtNotes').value = '';
        if (dateInp) dateInp.value = todayJalali();
        const dd = document.getElementById('debtDueDate'); if (dd) dd.value = '';
        const dl = document.getElementById('debtLocked'); if (dl) dl.checked = false;
        setDebtType(defaultType === 'dong_split' || defaultType === 'owed_by_me' ? defaultType : 'owed_to_me');
        setDebtCardMode('apply');
        if (modeWrap) modeWrap.style.display = '';
        if (titleEl) titleEl.textContent = 'ثبت قرض یا دنگ شخصی';
      }
      const moreDet = document.getElementById('debtMoreOptions'); if (moreDet) moreDet.open = !!editId;
      openSheet('debtSheet');
    }
    function openDebtModalForCurrentPerson() {
      const groups = groupDebtsByPerson(getDebts());
      const g = groups.find(x => x.key === activeDebtPersonKey);
      openDebtModal(null, g ? g.name : '');
    }
    function toggleDebtLock(id) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d || d.settled || d.type !== 'owed_by_me') return;
      d.locked = !d.locked;
      if (d.locked && !d.card) d.card = resolveActiveCardName('');
      saveDebts(list);
      renderHome();
      renderWalletPlanPane();
      showToast(d.locked ? ('مبلغ بدهی به «' + d.person + '» روی کارت قفل شد') : ('قفل بدهی به «' + d.person + '» برداشته شد'));
    }
    function submitDebt(e) {
      e.preventDefault();
      const editId = (document.getElementById('debtEditId') || {}).value || '';
      const rawType = document.getElementById('debtType').value || 'owed_to_me';
      const isDongSplit = rawType === 'dong_split';
      const type = isDongSplit ? 'owed_to_me' : rawType;
      const person = document.getElementById('debtPerson').value.trim();
      const rawAmt = parseNum(document.getElementById('debtAmount').value);
      const dongCnt = isDongSplit ? Math.max(2, parseInt(toEn((document.getElementById('debtDongPeople') || {}).value || '2'), 10) || 2) : 1;
      const amount = isDongSplit ? Math.round(rawAmt / dongCnt) : rawAmt;
      const cardMode = document.getElementById('debtCardMode').value || 'apply';
      const locked = type === 'owed_by_me' && !!(document.getElementById('debtLocked') && document.getElementById('debtLocked').checked);
      const selectedCard = (document.getElementById('debtCard') || {}).value || '';
      const card = (cardMode === 'apply' || locked || editId) ? selectedCard : '';
      const dateRaw = ((document.getElementById('debtDate') || {}).value || '').trim();
      const itemDate = dateRaw ? normalizeDateStr(dateRaw, true) : todayJalali();
      if (dateRaw && !itemDate) return showToast('فرمت تاریخ انجام معتبر نیست (YYYY/MM/DD)');
      const dueRaw = (document.getElementById('debtDueDate') || {}).value || '';
      const dueDate = dueRaw.trim() ? normalizeDateStr(dueRaw, true) : '';
      if (dueRaw.trim() && !dueDate) return showToast('فرمت تاریخ سررسید معتبر نیست (YYYY/MM/DD)');
      const notes = document.getElementById('debtNotes').value.trim();
      if (!person || amount <= 0) return;
      const list = getDebts();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) {
          list[idx] = Object.assign({}, list[idx], { type, person, amount, card: locked ? selectedCard : (list[idx].card || selectedCard), date: itemDate, dueDate, locked, notes });
          saveDebts(list);
          closeSheet('debtSheet');
          renderHome();
          renderHomeDueBanner();
          renderWalletPlanPane();
          showToast('قرض / دنگ ویرایش شد');
          return;
        }
      }
      const id = genId('db');
      list.unshift({ id, type, person, amount, card, dueDate, locked, date: itemDate, notes, settled: false });
      saveDebts(list);
      closeSheet('debtSheet');
      renderHome();
      renderHomeDueBanner();
      if (cardMode === 'apply' && card) {
        const isLend = type === 'owed_to_me';
        enqueueOp('addTransaction', {
          id: genId('tx'), date: itemDate,
          type: isLend ? 'هزینه' : 'درآمد',
          category: 'قرض و دنگ',
          fromAccount: isLend ? card : '',
          toAccount: isLend ? '' : card,
          client: '', amount: amount,
          notes: (isLend ? 'قرض به ' : 'قرض از ') + person + (notes ? ('، ' + notes) : '')
        }, 'قرض ثبت و موجودی کارت ' + card + ' بروزرسانی شد');
      } else {
        showToast('قرض ثبت شد (بدون تغییر در موجودی کارت)');
      }
    }
    function settleDebt(id, preferredCard, customSettleDate) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d || d.settled) return;
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const card = preferredCard === '__none__' ? '' : (preferredCard || d.card || (accs[0] ? accs[0].name : ''));
      const sDate = customSettleDate || todayJalali();
      d.settled = true;
      d.locked = false;
      d.settledDate = sDate;
      saveDebts(list);
      const rems = getReminders();
      let rCh = false;
      rems.forEach(r => { if (!r.done && r.linkedDebtId === d.id) { r.done = true; rCh = true; } });
      if (rCh) { saveReminders(rems); renderReminders(); }
      renderHomeDueBanner();
      if (card) {
        const isLend = d.type === 'owed_to_me';
        enqueueOp('addTransaction', {
          id: genId('tx'), date: sDate,
          type: isLend ? 'درآمد' : 'هزینه',
          category: 'قرض و دنگ',
          fromAccount: isLend ? '' : card,
          toAccount: isLend ? card : '',
          client: '', amount: d.amount,
          notes: (isLend ? 'تسویه طلب از ' : 'بازپرداخت بدهی به ') + d.person + (d.notes ? (' (' + d.notes + ')') : '')
        }, 'تسویه شد و ' + fmt(d.amount) + ' ت روی کارت ' + card + ' اعمال شد');
      } else {
        renderHome();
        showToast('قرض در تاریخ ' + toFa(sDate) + ' تسویه شد');
      }
    }
    function deleteDebt(id) {
      const prev = JSON.parse(JSON.stringify(getDebts()));
      const hit = prev.find(x => x.id === id);
      if (!hit) return;
      saveDebts(prev.filter(x => x.id !== id));
      const rems = getReminders();
      if (rems.some(r => r.linkedDebtId === id && !r.done)) saveReminders(rems.map(r => (r.linkedDebtId === id && !r.done) ? Object.assign({}, r, { done: true }) : r));
      renderHome();
      renderHomeDueBanner();
      showUndo('مورد قرض حذف شد', () => { saveDebts(prev); renderHome(); renderHomeDueBanner(); });
    }
    function deletePersonOpenDebts(personKey) {
      const prev = JSON.parse(JSON.stringify(getDebts()));
      const next = prev.filter(d => !(normPersonKey(d.person) === personKey && !d.settled));
      if (next.length === prev.length) return;
      saveDebts(next);
      renderHome();
      renderHomeDueBanner();
      showUndo('موارد باز این شخص حذف شد', () => { saveDebts(prev); renderHome(); renderHomeDueBanner(); });
    }

    function openDebtPersonSheet(personKey) {
      activeDebtPersonKey = personKey;
      const g = groupDebtsByPerson(getDebts()).find(x => x.key === personKey);
      activePersonSheetTab = (g && g.openItems.length === 0 && g.settledItems.length > 0) ? 'settled' : 'open';
      renderDebtPersonSheet();
      openSheet('debtPersonSheet');
    }
    function setPersonSheetTab(tab) {
      activePersonSheetTab = tab === 'settled' ? 'settled' : 'open';
      renderDebtPersonSheet();
    }
    function renderDebtPersonSheet() {
      const groups = groupDebtsByPerson(getDebts());
      const g = groups.find(x => x.key === activeDebtPersonKey);
      const titleEl = document.getElementById('dpPersonTitle');
      const sumEl = document.getElementById('dpSummaryBody');
      const listEl = document.getElementById('dpItemsList');
      const settleBtn = document.getElementById('dpSettleBtn');
      if (!g) {
        if (titleEl) titleEl.textContent = 'حساب شخص';
        if (sumEl) sumEl.innerHTML = '';
        if (listEl) listEl.innerHTML = '<div class="card empty-state" style="padding:14px;">موردی ثبت نشده است.</div>';
        if (settleBtn) settleBtn.style.display = 'none';
        return;
      }
      if (titleEl) titleEl.textContent = 'حساب ' + g.name;
      if (settleBtn) settleBtn.style.display = g.openItems.length ? '' : 'none';
      const netColor = g.net > 0 ? 'var(--success)' : (g.net < 0 ? 'var(--danger)' : 'var(--muted)');
      const statusTxt = g.net > 0 ? (g.name + ' به من بدهکاره') : (g.net < 0 ? ('من به ' + g.name + ' بدهکارم') : 'حساب این شخص تسویه است');
      const subBreakdown = (g.owedToMe > 0 && g.owedByMe > 0)
        ? ('طلب من ' + maskAmt(fmt(g.owedToMe)) + ' ت · بدهی من ' + maskAmt(fmt(g.owedByMe)) + ' ت')
        : (toFa(g.openItems.length) + ' مورد باز' + (g.settledItems.length ? (' · ' + toFa(g.settledItems.length) + ' مورد تسویه‌شده') : ''));
      if (sumEl) {
        sumEl.innerHTML =
          '<div class="dp-status-banner">' +
            '<div><div class="dp-status-txt" style="color:' + netColor + ';">' + escapeHtml(statusTxt) + '</div><div class="dp-status-sub">' + subBreakdown + '</div></div>' +
            '<div style="font-size:16px;font-weight:800;color:' + netColor + ';white-space:nowrap;">' + maskAmt(fmt(Math.abs(g.net))) + ' <span style="font-size:11px;font-weight:500;color:var(--muted);">ت</span></div>' +
          '</div>';
      }
      let html = '';

      if (activePersonSheetTab === 'open') {
        if (!g.openItems.length) {
          html += '<div class="card empty-state" style="padding:14px;">هیچ مورد بازی با ' + escapeHtml(g.name) + ' نداری.</div>';
        } else {
          html += '<button type="button" class="btn btn-soft btn-sm" style="width:100%;margin-bottom:10px;display:flex;align-items:center;justify-content:center;gap:6px;" onclick="settlePersonAllToday(\'' + escJsAttr(g.key) + '\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>تسویه کامل امروز (' + toFa(g.openItems.length) + ' مورد)</span></button>';
          html += '<div class="tx-group-box">' + g.openItems.map(d => {
            const isLend = d.type === 'owed_to_me';
            const did = escJsAttr(d.id);
            const pk = escJsAttr(g.key);
            const meta = [
              isLend ? 'طلب من' : 'بدهی من',
              d.date ? ('انجام ' + toFa(d.date)) : '',
              d.dueDate ? ('سررسید ' + toFa(d.dueDate)) : '',
              d.card ? ('کارت ' + escapeHtml(d.card)) : ''
            ].filter(Boolean).join(' · ');
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body tappable-body" onclick="openDebtModal(\'' + did + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + escapeHtml(d.notes || (isLend ? 'قرض به ' + g.name : 'قرض از ' + g.name)) + '</span>' +
                    (!isLend && d.locked ? LOCK_ICON_SVG : '') +
                  '</div>' +
                  '<div class="fintech-item-sub">' + meta + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (isLend ? 'var(--success)' : 'var(--danger)') + ';">' + maskAmt(fmt(d.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts">' +
                  '<button type="button" class="debt-settle-btn" onclick="openDebtSettleSheet(\'' + pk + '\', \'' + did + '\')"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>ثبت تسویه</span></button>' +
                '</div>' +
                '<div class="row-more-wrap">' +
                  '<button type="button" class="row-more-btn" aria-label="گزینه‌های مورد" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                  '<div class="row-more-menu">' +
                    '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); openDebtModal(\'' + did + '\')">ویرایش</button>' +
                    (!isLend ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); toggleDebtLock(\'' + did + '\')">' + (d.locked ? 'برداشتن قفل کارت' : 'قفل روی کارت') + '</button>' : '') +
                    '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteDebt(\'' + did + '\')">حذف</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      } else {
        if (!g.settledItems.length) {
          html += '<div class="card empty-state" style="padding:14px;">هنوز مورد تسویه‌شده‌ای ثبت نشده است.</div>';
        } else {
          html += '<div class="tx-group-box" style="opacity:0.86;">' + g.settledItems.slice(0, 20).map(d => {
            const isLend = d.type === 'owed_to_me';
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(d.notes || (isLend ? 'طلب تسویه‌شده' : 'بدهی تسویه‌شده')) + '</span></div>' +
                  '<div class="fintech-item-sub">انجام ' + toFa(d.date || '—') + ' · پرداخت ' + toFa(d.settledDate || '—') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:var(--muted);">' + maskAmt(fmt(d.amount)) + ' <span style="font-size:10px;">ت</span></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
      const _dpPk = escJsAttr(g.key);
      html += '<div class="sheet-tool-bar">' +
        '<button type="button" class="sheet-tool-btn" onclick="shareDebtReminder(\'person\', \'' + _dpPk + '\')">ارسال پیام</button>' +
        '<button type="button" class="sheet-tool-btn" onclick="exportDongPng(\'person\', \'' + _dpPk + '\')">خروجی عکس</button>' +
        '<button type="button" class="sheet-tool-btn danger" onclick="deletePersonAllDebts(\'' + _dpPk + '\')">حذف حساب</button>' +
      '</div>';
      if (listEl) {
        let seg = document.getElementById('dpTabSeg');
        let contentWrap = document.getElementById('dpTabContent');
        const isNewSeg = !seg || !listEl.contains(seg) || !contentWrap;
        if (isNewSeg) {
          listEl.innerHTML =
            '<div class="segmented" id="dpTabSeg" style="margin-bottom:10px;">' +
              '<button type="button" class="seg-btn" id="dpTabOpenBtn" onclick="setPersonSheetTab(\'open\')"></button>' +
              '<button type="button" class="seg-btn" id="dpTabSettledBtn" onclick="setPersonSheetTab(\'settled\')"></button>' +
            '</div><div id="dpTabContent"></div>';
          seg = document.getElementById('dpTabSeg');
          contentWrap = document.getElementById('dpTabContent');
        }
        const bOpen = document.getElementById('dpTabOpenBtn');
        const bSet = document.getElementById('dpTabSettledBtn');
        if (bOpen) { bOpen.textContent = 'موارد باز (' + toFa(g.openItems.length) + ')'; bOpen.classList.toggle('active', activePersonSheetTab === 'open'); }
        if (bSet) { bSet.textContent = 'تسویه‌شده‌ها (' + toFa(g.settledItems.length) + ')'; bSet.classList.toggle('active', activePersonSheetTab === 'settled'); }
        if (contentWrap) contentWrap.innerHTML = html;
        if (seg && typeof syncSegmentedGlass === 'function') {
          requestAnimationFrame(() => syncSegmentedGlass(seg, !isNewSeg));
          if (isNewSeg) setTimeout(() => syncSegmentedGlass(seg, false), 90);
        }
      }
    }
    function setDsCardMode(val) {
      const inp = document.getElementById('dsCardMode');
      if (inp) inp.value = val;
      document.querySelectorAll('#dsCardModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      const wrap = document.getElementById('dsCardWrap');
      if (wrap) wrap.style.display = val === 'apply' ? '' : 'none';
    }
    function openDebtSettleSheet(personKey, itemId) {
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const sel = document.getElementById('dsCard');
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      document.getElementById('dsMode').value = itemId ? 'item' : 'person';
      document.getElementById('dsTargetId').value = itemId || '';
      document.getElementById('dsPersonKey').value = personKey || '';
      document.getElementById('dsTripId').value = '';
      document.getElementById('dsTripFrom').value = '';
      document.getElementById('dsTripTo').value = '';
      document.getElementById('dsDate').value = todayJalali();
      setDsCardMode(accs.length ? 'apply' : 'none');

      const groups = groupDebtsByPerson(getDebts());
      const g = groups.find(x => x.key === personKey);
      if (itemId) {
        const d = getDebts().find(x => x.id === itemId);
        if (!d) return;
        document.getElementById('dsTitle').textContent = 'ثبت تسویه مورد';
        document.getElementById('dsSubtitle').textContent = (d.type === 'owed_to_me' ? 'دریافت از ' : 'پرداخت به ') + d.person + (d.notes ? (' بابت ' + d.notes) : '');
        setMoneyInput('dsAmount', d.amount);
        if (sel && d.card) sel.value = d.card;
      } else if (g) {
        document.getElementById('dsTitle').textContent = 'تسویه حساب ' + g.name;
        const absNet = Math.abs(g.net);
        document.getElementById('dsSubtitle').textContent = g.net > 0
          ? ('طلب خالص از ' + g.name + ': ' + fmt(absNet) + ' تومان (مبلغ کمتر = تسویه جزئی)')
          : (g.net < 0 ? ('بدهی خالص به ' + g.name + ': ' + fmt(absNet) + ' تومان (مبلغ کمتر = پرداخت جزئی)') : 'حساب طلب و بدهی برابر است؛ با ثبت تسویه، موارد باز ته‌اتر و بسته می‌شوند.');
        setMoneyInput('dsAmount', absNet || 0);
      }
      openSheet('debtSettleSheet');
    }
    function openTripSettleSheet(tripId, fromName, toName, amt) {
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const sel = document.getElementById('dsCard');
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      document.getElementById('dsMode').value = 'trip';
      document.getElementById('dsTargetId').value = '';
      document.getElementById('dsPersonKey').value = '';
      document.getElementById('dsTripId').value = tripId;
      document.getElementById('dsTripFrom').value = fromName;
      document.getElementById('dsTripTo').value = toName;
      document.getElementById('dsDate').value = todayJalali();
      const involvesMe = normPersonKey(fromName) === normPersonKey('من') || normPersonKey(toName) === normPersonKey('من');
      setDsCardMode(involvesMe && accs.length ? 'apply' : 'none');
      document.getElementById('dsTitle').textContent = 'ثبت تسویه سفر';
      document.getElementById('dsSubtitle').textContent = fromName + ' ← ' + toName + ' (مبلغ پیشنهادی: ' + fmt(amt) + ' تومان)';
      setMoneyInput('dsAmount', amt);
      openSheet('debtSettleSheet');
    }

    function applyPersonDebtSettlement(personKey, payAmt, settleDate, cardName) {
      const list = JSON.parse(JSON.stringify(getDebts()));
      const prevSnap = JSON.parse(JSON.stringify(list));
      const openItems = list.filter(d => normPersonKey(d.person) === personKey && !d.settled);
      if (!openItems.length) return false;
      const personName = openItems[0].person;
      const owedToMe = openItems.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + (Number(d.amount) || 0), 0);
      const owedByMe = openItems.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + (Number(d.amount) || 0), 0);
      const net = owedToMe - owedByMe;

      if (net === 0 || payAmt >= Math.abs(net)) {
        openItems.forEach(d => { d.settled = true; d.locked = false; d.settledDate = settleDate; });
        saveDebts(list);
        if (cardName && Math.abs(net) > 0) {
          const isLend = net > 0;
          enqueueOp('addTransaction', {
            id: genId('tx'), date: settleDate,
            type: isLend ? 'درآمد' : 'هزینه',
            category: 'قرض و دنگ',
            fromAccount: isLend ? '' : cardName,
            toAccount: isLend ? cardName : '',
            client: '', amount: Math.abs(net),
            notes: (isLend ? 'تسویه حساب از ' : 'تسویه بدهی به ') + personName
          }, '');
        }
        renderHome();
        renderHomeDueBanner();
        showUndo('حساب ' + personName + ' در تاریخ ' + toFa(settleDate) + ' تسویه شد', () => { saveDebts(prevSnap); renderHome(); renderHomeDueBanner(); });
        return true;
      }

      // Partial settlement across dominant direction (FIFO)
      const targetType = net > 0 ? 'owed_to_me' : 'owed_by_me';
      let rem = payAmt;
      const targets = openItems.filter(d => d.type === targetType);
      for (let i = 0; i < targets.length && rem > 0; i++) {
        const d = targets[i];
        const da = Number(d.amount) || 0;
        if (rem >= da) {
          d.settled = true;
          d.locked = false;
          d.settledDate = settleDate;
          rem -= da;
        } else {
          d.amount = da - rem;
          list.unshift({
            id: genId('db'), type: d.type, person: d.person, amount: rem,
            card: cardName || d.card || '', dueDate: '', locked: false,
            date: d.date || settleDate, settledDate: settleDate,
            notes: (d.notes ? (d.notes + ' — ') : '') + 'پرداخت جزئی',
            settled: true
          });
          rem = 0;
        }
      }
      saveDebts(list);
      if (cardName) {
        const isLend = targetType === 'owed_to_me';
        enqueueOp('addTransaction', {
          id: genId('tx'), date: settleDate,
          type: isLend ? 'درآمد' : 'هزینه',
          category: 'قرض و دنگ',
          fromAccount: isLend ? '' : cardName,
          toAccount: isLend ? cardName : '',
          client: '', amount: payAmt,
          notes: (isLend ? 'دریافت جزئی از ' : 'پرداخت جزئی به ') + personName
        }, '');
      }
      renderHome();
      renderHomeDueBanner();
      showUndo('مبلغ ' + fmt(payAmt) + ' ت تسویه شد', () => { saveDebts(prevSnap); renderHome(); renderHomeDueBanner(); });
      return true;
    }

    function submitDebtSettleForm(e) {
      e.preventDefault();
      const mode = document.getElementById('dsMode').value;
      const amt = parseNum(document.getElementById('dsAmount').value);
      const dateRaw = (document.getElementById('dsDate').value || '').trim();
      const sDate = dateRaw ? normalizeDateStr(dateRaw, true) : todayJalali();
      if (!sDate) return showToast('فرمت تاریخ پرداخت معتبر نیست');
      const cardMode = document.getElementById('dsCardMode').value;
      const card = cardMode === 'apply' ? ((document.getElementById('dsCard') || {}).value || '') : '__none__';

      if (mode === 'item') {
        const id = document.getElementById('dsTargetId').value;
        const d = getDebts().find(x => x.id === id);
        if (!d) return;
        if (amt > 0 && amt < d.amount) {
          const list = JSON.parse(JSON.stringify(getDebts()));
          const prevSnap = JSON.parse(JSON.stringify(list));
          const target = list.find(x => x.id === id);
          if (target) {
            target.amount = target.amount - amt;
            list.unshift({
              id: genId('db'), type: target.type, person: target.person, amount: amt,
              card: card === '__none__' ? '' : card, dueDate: '', locked: false,
              date: target.date || sDate, settledDate: sDate,
              notes: (target.notes ? (target.notes + ' — ') : '') + 'پرداخت جزئی',
              settled: true
            });
            saveDebts(list);
            if (card && card !== '__none__') {
              const isLend = target.type === 'owed_to_me';
              enqueueOp('addTransaction', { id: genId('tx'), date: sDate, type: isLend ? 'درآمد' : 'هزینه', category: 'قرض و دنگ', fromAccount: isLend ? '' : card, toAccount: isLend ? card : '', client: '', amount: amt, notes: (isLend ? 'دریافت جزئی از ' : 'پرداخت جزئی به ') + target.person }, '');
            }
            closeSheet('debtSettleSheet');
            renderHome();
            showUndo('مبلغ ' + fmt(amt) + ' ت پرداخت شد', () => { saveDebts(prevSnap); renderHome(); });
          }
        } else {
          settleDebt(id, card, sDate);
          closeSheet('debtSettleSheet');
        }
        return;
      }

      if (mode === 'person') {
        const pk = document.getElementById('dsPersonKey').value;
        if (!applyPersonDebtSettlement(pk, amt, sDate, card === '__none__' ? '' : card)) return;
        closeSheet('debtSettleSheet');
        return;
      }

      if (mode === 'trip') {
        const tid = document.getElementById('dsTripId').value;
        const from = document.getElementById('dsTripFrom').value;
        const to = document.getElementById('dsTripTo').value;
        if (amt <= 0) return;
        const trips = JSON.parse(JSON.stringify(getTrips()));
        const prevSnap = JSON.parse(JSON.stringify(trips));
        const t = trips.find(x => x.id === tid);
        if (!t) return;
        if (!Array.isArray(t.settlements)) t.settlements = [];
        t.settlements.unshift({ id: genId('tset'), from, to, amount: amt, date: sDate, card: card === '__none__' ? '' : card });
        saveTrips(trips);
        if (card && card !== '__none__') {
          const iPay = normPersonKey(from) === normPersonKey('من');
          const iReceive = normPersonKey(to) === normPersonKey('من');
          if (iPay || iReceive) {
            enqueueOp('addTransaction', {
              id: genId('tx'), date: sDate,
              type: iReceive ? 'درآمد' : 'هزینه',
              category: 'قرض و دنگ',
              fromAccount: iPay ? card : '',
              toAccount: iReceive ? card : '',
              client: '', amount: amt,
              notes: 'تسویه سفر «' + t.title + '»: ' + from + ' به ' + to
            }, '');
          }
        }
        closeSheet('debtSettleSheet');
        renderHome();
        showUndo('تسویه سفر در تاریخ ' + toFa(sDate) + ' ثبت شد', () => { saveTrips(prevSnap); renderHome(); });
      }
    }

    // ==================== سفر و دورهمی (دنگ گروهی چندنفره) ====================
    function computeTripSummary(trip) {
      const members = Array.isArray(trip.members) && trip.members.length ? trip.members.slice() : ['من'];
      const stats = {};
      members.forEach(m => { stats[m] = { name: m, paid: 0, share: 0, settledDelta: 0, net: 0 }; });
      const ensureMember = (m) => {
        if (m && !stats[m]) { stats[m] = { name: m, paid: 0, share: 0, settledDelta: 0, net: 0 }; members.push(m); }
      };
      let totalSpent = 0;
      (trip.expenses || []).forEach(ex => {
        const amt = Number(ex.amount) || 0;
        if (amt <= 0) return;
        totalSpent += amt;
        ensureMember(ex.paidBy);
        stats[ex.paidBy].paid += amt;
        const split = (Array.isArray(ex.splitBetween) && ex.splitBetween.length) ? ex.splitBetween : members;
        split.forEach(ensureMember);
        const each = amt / split.length;
        split.forEach(m => { stats[m].share += each; });
      });
      (trip.settlements || []).forEach(st => {
        const amt = Number(st.amount) || 0;
        if (amt <= 0) return;
        ensureMember(st.from);
        ensureMember(st.to);
        stats[st.from].settledDelta += amt;
        stats[st.to].settledDelta -= amt;
      });
      const debtors = [];
      const creditors = [];
      members.forEach(m => {
        const s = stats[m];
        s.net = Math.round((s.paid - s.share) + s.settledDelta);
        if (s.net < -50) debtors.push({ name: m, amt: -s.net });
        else if (s.net > 50) creditors.push({ name: m, amt: s.net });
      });
      debtors.sort((a, b) => b.amt - a.amt);
      creditors.sort((a, b) => b.amt - a.amt);
      const transfers = [];
      let i = 0, j = 0;
      while (i < debtors.length && j < creditors.length) {
        const d = debtors[i], c = creditors[j];
        const x = Math.min(d.amt, c.amt);
        if (x > 0) transfers.push({ from: d.name, to: c.name, amount: Math.round(x) });
        d.amt -= x;
        c.amt -= x;
        if (d.amt <= 50) i++;
        if (c.amt <= 50) j++;
      }
      const myStat = stats['من'] || stats[members.find(m => normPersonKey(m) === normPersonKey('من'))] || { paid: 0, share: 0, net: 0 };
      return { members, stats, totalSpent, myStat, transfers };
    }

    function openTripModal(editId) {
      const existing = editId ? getTrips().find(t => t.id === editId) : null;
      document.getElementById('tripEditId').value = existing ? existing.id : '';
      document.getElementById('tripTitle').value = existing ? (existing.title || '') : '';
      document.getElementById('tripDate').value = existing ? (existing.date || todayJalali()) : todayJalali();
      const others = existing ? (existing.members || []).filter(m => normPersonKey(m) !== normPersonKey('من')) : [];
      document.getElementById('tripMembersInput').value = others.join('، ');
      document.getElementById('tripSheetTitle').textContent = existing ? 'ویرایش سفر یا دورهمی' : 'سفر یا دورهمی جدید';
      openSheet('tripSheet');
    }
    function submitTripForm(e) {
      e.preventDefault();
      const editId = document.getElementById('tripEditId').value;
      const title = document.getElementById('tripTitle').value.trim();
      const dateRaw = (document.getElementById('tripDate').value || '').trim();
      const tDate = dateRaw ? normalizeDateStr(dateRaw, true) : todayJalali();
      if (!tDate) return showToast('فرمت تاریخ شروع معتبر نیست');
      const rawMembers = document.getElementById('tripMembersInput').value
        .split(/[،,\n]+/).map(s => s.trim()).filter(Boolean);
      const members = ['من'];
      const seen = new Set([normPersonKey('من')]);
      rawMembers.forEach(m => {
        const k = normPersonKey(m);
        if (k && !seen.has(k)) { seen.add(k); members.push(m); }
      });
      if (!title || members.length < 2) return showToast('عنوان و حداقل یک هم‌سفر را وارد کن');
      const trips = getTrips();
      if (editId) {
        const idx = trips.findIndex(x => x.id === editId);
        if (idx >= 0) {
          trips[idx] = Object.assign({}, trips[idx], { title, date: tDate, members });
          saveTrips(trips);
          closeSheet('tripSheet');
          showToast('سفر ویرایش شد');
          return;
        }
      }
      const newTrip = { id: genId('trp'), title, date: tDate, members, expenses: [], settlements: [] };
      trips.unshift(newTrip);
      saveTrips(trips);
      closeSheet('tripSheet');
      activeDebtsSubTab = 'trips';
      setDebtsSubTab('trips');
      openTripDetail(newTrip.id);
      showToast('سفر «' + title + '» ساخته شد');
    }
    function openTripDetail(tripId) {
      activeTripId = tripId;
      activeTripDetailTab = 'settle';
      renderTripDetailSheet();
      openSheet('tripDetailSheet');
    }
    function setTripDetailTab(tab) {
      activeTripDetailTab = (tab === 'expenses' || tab === 'members') ? tab : 'settle';
      renderTripDetailSheet();
    }
    function addMemberToTripInline(tripId) {
      const inp = document.getElementById('tripNewMemberInp');
      const name = inp ? inp.value.trim() : '';
      if (!name) return showToast('نام عضو را بنویس');
      const trips = getTrips();
      const t = trips.find(x => x.id === tripId);
      if (!t) return;
      if (!t.members.some(m => normPersonKey(m) === normPersonKey(name))) {
        t.members.push(name);
        saveTrips(trips);
        showToast('«' + name + '» اضافه شد');
      } else {
        showToast('این عضو قبلاً اضافه شده است');
      }
    }

    function getMyDefaultShareCardInfo() {
      const cardNumEl = document.getElementById('invCardNumber');
      const holderEl = document.getElementById('invCardHolder');
      let num = (cardNumEl && cardNumEl.value) ? cardNumEl.value.trim() : '';
      let holder = (holderEl && holderEl.value) ? holderEl.value.trim() : '';
      if (!num) {
        try { num = (localStorage.getItem('cutkif_inv_card_num') || '').trim(); } catch (e) {}
      }
      if (!holder) {
        try { holder = (localStorage.getItem('cutkif_inv_card_holder') || '').trim(); } catch (e) {}
      }
      if (!num) {
        const acc = (state.accounts || []).find(a => !a.archived && a.cardNumber && String(a.cardNumber).replace(/\D/g, '').length >= 12);
        if (acc) num = String(acc.cardNumber).trim();
      }
      return { num, holder };
    }

    function shareDebtReminder(mode, keyOrId) {
      let text = '';
      let title = 'یادآوری تسویه حساب';
      const cardInfo = getMyDefaultShareCardInfo();
      const cardLine = cardInfo.num ? ('\nشماره کارت: ' + toFa(cardInfo.num) + (cardInfo.holder ? (' (' + cardInfo.holder + ')') : '')) : '';

      if (mode === 'person') {
        const g = groupDebtsByPerson(getDebts()).find(x => x.key === keyOrId);
        if (!g || !g.openItems.length) return showToast('حساب بازی برای ارسال پیام وجود ندارد');
        const notesList = g.openItems.map(d => d.notes).filter(Boolean).slice(0, 3).join('، ');
        const reasonPart = notesList ? (' بابت ' + notesList) : '';
        if (g.net > 0) {
          title = 'یادآوری تسویه ' + g.name;
          text = 'سلام ' + g.name + ' عزیز،\nیادآوری تسویه حساب به مبلغ ' + toFa(fmt(g.net)) + ' تومان' + reasonPart + '.' + cardLine + '\nممنون';
        } else if (g.net < 0) {
          title = 'تسویه حساب با ' + g.name;
          text = 'سلام ' + g.name + ' عزیز،\nبدهی من به شما مبلغ ' + toFa(fmt(-g.net)) + ' تومان' + reasonPart + ' هست. لطفاً شماره کارتت رو بفرست تا برات واریز کنم.';
        } else {
          return showToast('تراز حساب این شخص صفر است');
        }
      } else if (mode === 'trip') {
        const t = getTrips().find(x => x.id === keyOrId);
        if (!t) return;
        const sum = computeTripSummary(t);
        title = 'حساب کتاب ' + t.title;
        const lines = [
          'حساب کتاب «' + t.title + '»',
          'جمع کل هزینه‌ها: ' + toFa(fmt(sum.totalSpent)) + ' تومان (' + toFa(sum.members.length) + ' نفر)'
        ];
        if (sum.transfers.length) {
          lines.push('');
          lines.push('تسویه‌های لازم:');
          sum.transfers.forEach(tr => {
            lines.push('• ' + tr.from + ' ← ' + tr.to + ': ' + toFa(fmt(tr.amount)) + ' تومان');
          });
          if (sum.transfers.some(tr => tr.to === 'من') && cardLine) {
            lines.push(cardLine.trim());
          }
        } else {
          lines.push('همه حساب‌های این سفر تسویه شده است.');
        }
        text = lines.join('\n');
      }
      if (!text) return;

      if (navigator.share) {
        navigator.share({ title, text }).catch(() => {
          copyTextFallback(text, 'متن پیام تسویه کپی شد — آماده ارسال');
        });
      } else {
        copyTextFallback(text, 'متن پیام تسویه کپی شد — آماده ارسال در واتساپ یا تلگرام');
      }
    }

    function copyTextFallback(text, okMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          showToast(okMsg);
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showToast(okMsg);
      }
    }

    function transferTripBalancesToPersons(tripId) {
      const prevTrips = JSON.parse(JSON.stringify(getTrips()));
      const prevDebts = JSON.parse(JSON.stringify(getDebts()));
      const trips = getTrips();
      const t = trips.find(x => x.id === tripId);
      if (!t) return;
      const sum = computeTripSummary(t);
      const myTransfers = sum.transfers.filter(tr => tr.from === 'من' || tr.to === 'من');
      if (!myTransfers.length) return showToast('دنگِ بازی مربوط به تو در این سفر باقی نمانده است');

      const today = todayJalali();
      const debts = getDebts();
      if (!Array.isArray(t.settlements)) t.settlements = [];

      myTransfers.forEach(tr => {
        const isOwedToMe = tr.to === 'من';
        const personName = isOwedToMe ? tr.from : tr.to;
        debts.unshift({
          id: genId('db'),
          type: isOwedToMe ? 'owed_to_me' : 'owed_by_me',
          person: personName,
          amount: Math.round(tr.amount),
          card: '',
          date: today,
          dueDate: '',
          locked: false,
          notes: 'دنگ ' + t.title,
          settled: false,
          linkedTripId: t.id
        });
        t.settlements.unshift({
          id: genId('ts'),
          from: tr.from,
          to: tr.to,
          amount: Math.round(tr.amount),
          date: today,
          card: 'منتقل به حساب اشخاص'
        });
      });

      saveDebts(debts);
      saveTrips(trips);
      renderHome();
      renderHomeDueBanner();
      renderWalletPlanPane();
      renderTripDetailSheet();
      showUndo(toFa(myTransfers.length) + ' مورد از دنگ «' + t.title + '» به حساب اشخاص منتقل شد', () => {
        saveDebts(prevDebts);
        saveTrips(prevTrips);
        renderHome();
        renderHomeDueBanner();
        renderWalletPlanPane();
        if (activeTripId === tripId) renderTripDetailSheet();
      });
    }

    function deleteTrip(tripId) {
      const prev = JSON.parse(JSON.stringify(getTrips()));
      if (!prev.some(x => x.id === tripId)) return;
      saveTrips(prev.filter(x => x.id !== tripId));
      closeSheet('tripDetailSheet');
      showUndo('سفر حذف شد', () => { saveTrips(prev); });
    }
    function renderTripDetailSheet() {
      const t = getTrips().find(x => x.id === activeTripId);
      const titleEl = document.getElementById('tdTitle');
      const bodyEl = document.getElementById('tdBody');
      if (!t || !bodyEl) return;
      if (titleEl) titleEl.textContent = t.title;
      const sum = computeTripSummary(t);
      const tid = escJsAttr(t.id);
      const myNet = sum.myStat.net || 0;
      const myNetColor = myNet > 50 ? 'var(--success)' : (myNet < -50 ? 'var(--danger)' : 'var(--muted)');
            const myBalStr = myNet > 50 ? ('طلب تو: ' + maskAmt(fmt(myNet)) + ' ت') : (myNet < -50 ? ('بدهی تو: ' + maskAmt(fmt(-myNet)) + ' ت') : 'تراز صفر');

      const topHtml =
        '<div class="trip-top-strip">' +
          '<div class="trip-top-col"><span class="trip-top-lbl">جمع کل سفر (' + toFa(sum.members.length) + ' نفر)</span><span class="trip-top-val">' + maskAmt(fmt(sum.totalSpent)) + ' تومان</span></div>' +
          '<div class="trip-top-col" style="text-align:left;"><span class="trip-top-lbl">وضعیت من</span><span class="trip-top-val" style="color:' + myNetColor + ';">' + myBalStr + '</span></div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-bottom:10px;" onclick="openTripExpenseModal(\'' + tid + '\')">+ ثبت هزینه جدید</button>' +
        '';
      let html = '';

      if (activeTripDetailTab === 'settle') {
        if (!sum.transfers.length) {
          html += '<div class="card empty-state" style="padding:14px;margin-bottom:10px;">همه حساب‌های این سفر تسویه است.</div>';
        } else {
          html += sum.transfers.map(tr => {
            return '<div class="trip-transfer-row">' +
              '<div class="trip-transfer-names"><span>' + escapeHtml(tr.from) + '</span><span style="color:var(--muted);">←</span><span>' + escapeHtml(tr.to) + '</span></div>' +
              '<span class="trip-transfer-amt">' + maskAmt(fmt(tr.amount)) + ' ت</span>' +
              '<button type="button" class="debt-settle-btn" onclick="openTripSettleSheet(\'' + tid + '\', \'' + escJsAttr(tr.from) + '\', \'' + escJsAttr(tr.to) + '\', ' + tr.amount + ')"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>ثبت تسویه</span></button>' +
            '</div>';
          }).join('');
        }
        const hasMyTripTransfers = sum.transfers.some(tr => tr.from === 'من' || tr.to === 'من');
        if (hasMyTripTransfers) {
          html += '<button type="button" class="btn btn-soft btn-sm" style="width:100%;margin-top:8px;gap:6px;" onclick="transferTripBalancesToPersons(\'' + tid + '\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/></svg><span>انتقال دنگ‌های من به حساب اشخاص</span></button>';
        }

      } else if (activeTripDetailTab === 'expenses') {
        if (!(t.expenses || []).length) {
          html += '<div class="card empty-state" style="padding:14px;">هنوز هزینه‌ای ثبت نشده است. با دکمه «+ ثبت هزینه جدید» شروع کن.</div>';
        } else {
          html += '<div class="tx-group-box">' + (t.expenses || []).map(ex => {
            const eid = escJsAttr(ex.id);
            const sc = (ex.splitBetween || sum.members).length;
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body tappable-body" onclick="openTripExpenseModal(\'' + tid + '\', \'' + eid + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(ex.title) + '</span></div>' +
                  '<div class="fintech-item-sub">پرداخت: ' + escapeHtml(ex.paidBy) + ' · انجام ' + toFa(ex.date || t.date) + ' · بین ' + toFa(sc) + ' نفر</div>' +
                '</div>' +
                '<div class="fintech-item-amt">' + maskAmt(fmt(ex.amount)) + ' <span style="font-size:10px;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<span style="font-size:11px;color:var(--muted);">سهم هر نفر: ' + maskAmt(fmt(Math.round(ex.amount / Math.max(1, sc)))) + ' ت</span>' +
                '<div class="row-more-wrap">' +
                  '<button type="button" class="row-more-btn" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                  '<div class="row-more-menu">' +
                    '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); openTripExpenseModal(\'' + tid + '\', \'' + eid + '\')">ویرایش</button>' +
                    '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteTripExpense(\'' + tid + '\', \'' + eid + '\')">حذف</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      } else {
        html +=
          '<div class="trip-add-member-row">' +
            '<input type="text" class="input" id="tripNewMemberInp" placeholder="نام عضو جدید..." />' +
            '<button type="button" class="btn btn-soft btn-sm" style="white-space:nowrap;" onclick="addMemberToTripInline(\'' + tid + '\')">+ افزودن عضو</button>' +
          '</div>' +
          '<div class="trip-members-bar">' +
            sum.members.map(m => '<span class="trip-member-chip">' + escapeHtml(m) + '</span>').join('') +
          '</div>';
        html += '<div class="dp-sec-lbl"><span>پرداخت‌های انجام‌شده (' + toFa((t.settlements || []).length) + ')</span></div>';
        if (!(t.settlements || []).length) {
          html += '<div class="card empty-state" style="padding:12px;">هنوز تسویه‌ای ثبت نشده است.</div>';
        } else {
          html += '<div class="tx-group-box">' + t.settlements.map(st => {
            return '<div class="row-card fintech-item"><div class="fintech-item-top">' +
              '<div class="fintech-item-body">' +
                '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(st.from) + ' ← ' + escapeHtml(st.to) + '</span></div>' +
                '<div class="fintech-item-sub">تاریخ پرداخت: ' + toFa(st.date || '—') + (st.card ? (' · کارت ' + escapeHtml(st.card)) : '') + '</div>' +
              '</div>' +
              '<div class="fintech-item-amt" style="color:var(--success);">' + maskAmt(fmt(st.amount)) + ' <span style="font-size:10px;color:var(--muted);">ت</span></div>' +
            '</div></div>';
          }).join('') + '</div>';
        }
      }
      html += '<div class="sheet-tool-bar">' +
        '<button type="button" class="sheet-tool-btn" onclick="shareDebtReminder(\'trip\', \'' + tid + '\')">ارسال پیام</button>' +
        '<button type="button" class="sheet-tool-btn" onclick="exportDongPng(\'trip\', \'' + tid + '\')">خروجی عکس</button>' +
        '<button type="button" class="sheet-tool-btn danger" onclick="deleteTrip(\'' + tid + '\')">حذف سفر</button>' +
      '</div>';
      let tdTop = document.getElementById('tdTopWrap');
      let tdSeg = document.getElementById('tdTabSeg');
      let tdBodyWrap = document.getElementById('tdTabContent');
      const isNewTd = !tdSeg || !bodyEl.contains(tdSeg) || !tdBodyWrap;
      if (isNewTd) {
        bodyEl.innerHTML =
          '<div id="tdTopWrap"></div>' +
          '<div class="segmented three" id="tdTabSeg" style="margin-bottom:12px;">' +
            '<button type="button" class="seg-btn" id="tdTabSettleBtn" onclick="setTripDetailTab(\'settle\')">کی به کی؟</button>' +
            '<button type="button" class="seg-btn" id="tdTabExpBtn" onclick="setTripDetailTab(\'expenses\')"></button>' +
            '<button type="button" class="seg-btn" id="tdTabMemBtn" onclick="setTripDetailTab(\'members\')">اعضا و پرداخت</button>' +
          '</div><div id="tdTabContent"></div>';
        tdTop = document.getElementById('tdTopWrap');
        tdSeg = document.getElementById('tdTabSeg');
        tdBodyWrap = document.getElementById('tdTabContent');
      }
      if (tdTop) tdTop.innerHTML = topHtml;
      const b1 = document.getElementById('tdTabSettleBtn');
      const b2 = document.getElementById('tdTabExpBtn');
      const b3 = document.getElementById('tdTabMemBtn');
      if (b1) b1.classList.toggle('active', activeTripDetailTab === 'settle');
      if (b2) { b2.textContent = 'هزینه‌ها (' + toFa((t.expenses || []).length) + ')'; b2.classList.toggle('active', activeTripDetailTab === 'expenses'); }
      if (b3) b3.classList.toggle('active', activeTripDetailTab === 'members');
      if (tdBodyWrap) tdBodyWrap.innerHTML = html;
      if (tdSeg && typeof syncSegmentedGlass === 'function') {
        requestAnimationFrame(() => syncSegmentedGlass(tdSeg, !isNewTd));
        if (isNewTd) setTimeout(() => syncSegmentedGlass(tdSeg, false), 90);
      }
    }
    function onTripExpensePayerChange() {
      const payer = (document.getElementById('tePaidBy') || {}).value || 'من';
      const isMe = normPersonKey(payer) === normPersonKey('من');
      const row = document.getElementById('teApplyCardRow');
      const chk = document.getElementById('teApplyCard');
      const wrap = document.getElementById('teCardWrap');
      if (row) row.style.display = isMe ? '' : 'none';
      if (wrap) wrap.style.display = (isMe && chk && chk.checked) ? '' : 'none';
    }
    function openTripExpenseModal(tripId, expId) {
      const t = getTrips().find(x => x.id === tripId);
      if (!t) return;
      const ex = expId ? (t.expenses || []).find(e => e.id === expId) : null;
      document.getElementById('teTripId').value = t.id;
      document.getElementById('teEditId').value = ex ? ex.id : '';
      document.getElementById('teSheetTitle').textContent = ex ? 'ویرایش هزینه سفر' : ('ثبت هزینه در «' + t.title + '»');
      document.getElementById('teTitle').value = ex ? (ex.title || '') : '';
      if (ex) setMoneyInput('teAmount', ex.amount);
      else document.getElementById('teAmount').value = '';
      document.getElementById('teDate').value = ex ? (ex.date || todayJalali()) : todayJalali();
      const payerSel = document.getElementById('tePaidBy');
      payerSel.innerHTML = (t.members || ['من']).map(m => '<option value="' + escapeHtml(m) + '">' + escapeHtml(m) + '</option>').join('');
      payerSel.value = ex ? ex.paidBy : 'من';
      const splitSet = new Set(ex && Array.isArray(ex.splitBetween) ? ex.splitBetween : (t.members || ['من']));
      document.getElementById('teSplitMembers').innerHTML = (t.members || ['من']).map(m =>
        '<button type="button" class="pill trip-split-pill' + (splitSet.has(m) ? ' active' : '') + '" data-member="' + escapeHtml(m) + '" onclick="this.classList.toggle(\'active\')">' + escapeHtml(m) + '</button>'
      ).join('');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const cSel = document.getElementById('teCard');
      if (cSel) cSel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const chk = document.getElementById('teApplyCard');
      if (chk) chk.checked = false;
      onTripExpensePayerChange();
      openSheet('tripExpenseSheet');
    }
    function submitTripExpenseForm(e) {
      e.preventDefault();
      const tid = document.getElementById('teTripId').value;
      const eid = document.getElementById('teEditId').value;
      const title = document.getElementById('teTitle').value.trim();
      const amount = parseNum(document.getElementById('teAmount').value);
      const paidBy = document.getElementById('tePaidBy').value || 'من';
      const dateRaw = (document.getElementById('teDate').value || '').trim();
      const exDate = dateRaw ? normalizeDateStr(dateRaw, true) : todayJalali();
      if (!exDate) return showToast('فرمت تاریخ انجام معتبر نیست');
      const splitBetween = Array.from(document.querySelectorAll('#teSplitMembers .trip-split-pill.active')).map(el => el.dataset.member).filter(Boolean);
      if (!title || amount <= 0 || !splitBetween.length) return showToast('عنوان، مبلغ و حداقل یک نفر برای تقسیم را انتخاب کن');
      const trips = getTrips();
      const t = trips.find(x => x.id === tid);
      if (!t) return;
      if (!Array.isArray(t.expenses)) t.expenses = [];
      if (eid) {
        const idx = t.expenses.findIndex(x => x.id === eid);
        if (idx >= 0) t.expenses[idx] = Object.assign({}, t.expenses[idx], { title, amount, paidBy, splitBetween, date: exDate });
      } else {
        t.expenses.unshift({ id: genId('texp'), title, amount, paidBy, splitBetween, date: exDate });
      }
      saveTrips(trips);
      const applyCard = normPersonKey(paidBy) === normPersonKey('من') && !eid && document.getElementById('teApplyCard') && document.getElementById('teApplyCard').checked;
      const card = applyCard ? ((document.getElementById('teCard') || {}).value || '') : '';
      if (card) {
        enqueueOp('addTransaction', {
          id: genId('tx'), date: exDate, type: 'هزینه', category: 'قرض و دنگ',
          fromAccount: card, toAccount: '', client: '', amount: amount,
          notes: 'سفر «' + t.title + '»: ' + title
        }, '');
      }
      closeSheet('tripExpenseSheet');
      showToast(eid ? 'هزینه سفر ویرایش شد' : 'هزینه سفر ثبت شد');
    }
    function deleteTripExpense(tripId, expId) {
      const prev = JSON.parse(JSON.stringify(getTrips()));
      const next = JSON.parse(JSON.stringify(prev));
      const t = next.find(x => x.id === tripId);
      if (!t) return;
      t.expenses = (t.expenses || []).filter(x => x.id !== expId);
      saveTrips(next);
      showUndo('هزینه سفر حذف شد', () => { saveTrips(prev); });
    }
    function copyTripSettlementText(tripId) {
      const t = getTrips().find(x => x.id === tripId);
      if (!t) return;
      const sum = computeTripSummary(t);
      const lines = ['حساب «' + t.title + '» (' + toFa(t.date) + ')', 'جمع کل: ' + fmt(sum.totalSpent) + ' تومان'];
      if (!sum.transfers.length) lines.push('همه حساب‌ها تسویه شده است.');
      else sum.transfers.forEach(tr => lines.push(tr.from + ' به ' + tr.to + ': ' + fmt(tr.amount) + ' تومان'));
      const txt = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast('متن تسویه کپی شد'));
      else showToast('متن آماده شد');
    }

    // ==================== خروجی عکس (PNG) برای قرض‌ها و سفرها ====================
    function exportCurrentPersonDongPng() {
      if (activeDebtPersonKey) exportDongPng('person', activeDebtPersonKey);
    }
    async function exportDongPng(mode, idOrKey) {
      if (document.fonts && document.fonts.load) {
        try { await Promise.all([400, 500, 600, 700, 800].map(w => document.fonts.load(w + ' 24px Vazirmatn', 'آب۱۲۳'))); } catch (e) {}
      }
      let title = 'خلاصه حساب قرض و دنگ';
      let subtitle = 'تاریخ گزارش: ' + toFa(todayJalali());
      let kpis = [];
      let rows = [];
      if (mode === 'trip') {
        const t = getTrips().find(x => x.id === idOrKey);
        if (!t) return;
        const sum = computeTripSummary(t);
        title = 'تقسیم‌بندی ' + t.title;
        subtitle = 'تاریخ: ' + toFa(t.date) + '  |  اعضا: ' + sum.members.join('، ');
        activeDongExportTitle = 'Jib-Trip-' + (t.date || 'report').replace(/\//g, '-') + '.png';
        kpis = [
          { lbl: 'جمع کل هزینه', val: fmt(sum.totalSpent) + ' ت', col: '#F8FAFC' },
          { lbl: 'سهم هر نفر (میانگین)', val: fmt(Math.round(sum.totalSpent / Math.max(1, sum.members.length))) + ' ت', col: '#93C5FD' },
          { lbl: 'موارد تسویه', val: sum.transfers.length ? (toFa(sum.transfers.length) + ' انتقال') : 'تسویه‌شده', col: sum.transfers.length ? '#FBBF24' : '#34D399' }
        ];
        rows = sum.transfers.length
          ? sum.transfers.map(tr => ({ left: tr.from + '  ←  ' + tr.to, sub: 'تسویه بدهی گروهی', right: fmt(tr.amount) + ' تومان', col: '#60A5FA' }))
          : [{ left: 'همه حساب‌ها تسویه است', sub: 'هیچ بدهی بازی باقی نمانده', right: '۰ تومان', col: '#34D399' }];
        (t.settlements || []).slice(0, 6).forEach(st => {
          rows.push({ left: st.from + ' به ' + st.to + ' (پرداخت‌شده)', sub: 'تاریخ پرداخت: ' + toFa(st.date || '—'), right: fmt(st.amount) + ' تومان', col: '#34D399' });
        });
      } else if (mode === 'person') {
        const g = groupDebtsByPerson(getDebts()).find(x => x.key === idOrKey);
        if (!g) return;
        title = 'صورت‌حساب ' + g.name;
        subtitle = 'تاریخ گزارش: ' + toFa(todayJalali());
        activeDongExportTitle = 'Jib-Person-' + todayJalali().replace(/\//g, '-') + '.png';
        const netLbl = g.net > 0 ? (g.name + ' به من بدهکاره') : (g.net < 0 ? ('من به ' + g.name + ' بدهکارم') : 'تراز برابر');
        kpis = [
          { lbl: 'طلب من', val: fmt(g.owedToMe) + ' ت', col: '#34D399' },
          { lbl: 'بدهی من', val: fmt(g.owedByMe) + ' ت', col: '#F87171' },
          { lbl: netLbl, val: fmt(Math.abs(g.net)) + ' ت', col: g.net >= 0 ? '#34D399' : '#F87171' }
        ];
        rows = g.openItems.map(d => ({
          left: (d.notes || (d.type === 'owed_to_me' ? 'طلب من' : 'بدهی من')),
          sub: (d.type === 'owed_to_me' ? 'طلب من' : 'بدهی من') + ' · انجام: ' + toFa(d.date || '—') + (d.dueDate ? (' · سررسید: ' + toFa(d.dueDate)) : ''),
          right: fmt(d.amount) + ' تومان',
          col: d.type === 'owed_to_me' ? '#34D399' : '#F87171'
        }));
        g.settledItems.slice(0, 5).forEach(d => {
          rows.push({
            left: (d.notes || 'مورد تسویه‌شده') + ' (تسویه)',
            sub: 'انجام: ' + toFa(d.date || '—') + ' · پرداخت: ' + toFa(d.settledDate || '—'),
            right: fmt(d.amount) + ' تومان',
            col: '#94A3B8'
          });
        });
      } else {
        const groups = groupDebtsByPerson(getDebts()).filter(g => g.openItems.length > 0);
        const totOwedToMe = groups.reduce((s, g) => s + Math.max(0, g.net), 0);
        const totOwedByMe = groups.reduce((s, g) => s + Math.max(0, -g.net), 0);
        activeDongExportTitle = 'Jib-Debts-' + todayJalali().replace(/\//g, '-') + '.png';
        kpis = [
          { lbl: 'کل طلب من از دیگران', val: fmt(totOwedToMe) + ' ت', col: '#34D399' },
          { lbl: 'کل بدهی من به دیگران', val: fmt(totOwedByMe) + ' ت', col: '#F87171' },
          { lbl: 'تراز خالص', val: fmt(Math.abs(totOwedToMe - totOwedByMe)) + ' ت', col: totOwedToMe >= totOwedByMe ? '#34D399' : '#F87171' }
        ];
        rows = groups.map(g => ({
          left: g.name + (g.net > 0 ? ' به من بدهکاره' : (g.net < 0 ? ' (من بدهکارم)' : ' (تراز صفر)')),
          sub: toFa(g.openItems.length) + ' مورد باز',
          right: fmt(Math.abs(g.net)) + ' تومان',
          col: g.net > 0 ? '#34D399' : (g.net < 0 ? '#F87171' : '#94A3B8')
        }));
      }
      if (!rows.length) rows.push({ left: 'موردی برای نمایش وجود ندارد', sub: '', right: '—', col: '#94A3B8' });

      const W = 1080;
      const H = Math.max(660, 390 + rows.length * 86 + 90);
      const canvas = document.getElementById('dongExportCanvas');
      if (!canvas) return;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.direction = 'rtl';

      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#111827';
      ctx.beginPath(); ctx.roundRect(36, 36, W - 72, H - 72, 28); ctx.fill();
      ctx.strokeStyle = 'rgba(148,163,184,0.18)'; ctx.lineWidth = 2; ctx.stroke();

      ctx.fillStyle = '#F8FAFC'; ctx.font = '800 36px Vazirmatn, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(title, W - 76, 108);
      ctx.fillStyle = '#94A3B8'; ctx.font = '500 21px Vazirmatn, sans-serif';
      ctx.fillText(subtitle, W - 76, 148);
      ctx.fillStyle = '#3B82F6'; ctx.font = '800 22px Vazirmatn, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(getInvoiceBrandName(), 76, 108);

      // KPI Strip
      const kw = (W - 152 - 32) / 3;
      kpis.forEach((k, idx) => {
        const kx = W - 76 - (idx + 1) * kw - idx * 16;
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.roundRect(kx, 180, kw, 104, 18); ctx.fill();
        ctx.fillStyle = '#94A3B8'; ctx.font = '500 18px Vazirmatn, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(k.lbl, kx + kw / 2, 218);
        ctx.fillStyle = k.col; ctx.font = '800 24px Vazirmatn, sans-serif';
        ctx.fillText(k.val, kx + kw / 2, 260);
      });

      let y = 326;
      rows.forEach((r, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(30,41,59,0.55)' : 'rgba(15,23,42,0.55)';
        ctx.beginPath(); ctx.roundRect(76, y, W - 152, 74, 14); ctx.fill();
        ctx.fillStyle = '#F8FAFC'; ctx.font = '700 22px Vazirmatn, sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(r.left, W - 98, y + 32);
        if (r.sub) {
          ctx.fillStyle = '#94A3B8'; ctx.font = '400 17px Vazirmatn, sans-serif';
          ctx.fillText(r.sub, W - 98, y + 60);
        }
        ctx.fillStyle = r.col || '#F8FAFC'; ctx.font = '800 23px Vazirmatn, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(r.right, 98, y + 46);
        y += 86;
      });

      ctx.fillStyle = '#64748B'; ctx.font = '500 17px Vazirmatn, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ساخته‌شده با اپلیکیشن جیب', W / 2, H - 62);

      document.getElementById('deTitle').textContent = title;
      openSheet('dongExportSheet');
    }
    function shareOrDownloadDongPng(preferShare) {
      const canvas = document.getElementById('dongExportCanvas');
      if (!canvas) return;
      const fileName = activeDongExportTitle || 'Jib-Dong.png';
      canvas.toBlob(async blob => {
        if (!blob) return;
        const file = new File([blob], fileName, { type: 'image/png' });
        if (preferShare && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: 'گزارش دنگ و حساب جیب' });
            showToast('تصویر به اشتراک گذاشته شد');
            return;
          } catch (e) { if (e.name === 'AbortError') return; }
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = fileName; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast('تصویر دانلود شد');
      }, 'image/png');
    }

        function setGoalMode(mode) {
      const m = mode === 'box' ? 'box' : 'card';
      const inp = document.getElementById('goalMode'); if (inp) inp.value = m;
      document.querySelectorAll('#goalModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === m));
      const cWrap = document.getElementById('goalCardWrap'); if (cWrap) cWrap.style.display = m === 'box' ? 'none' : '';
      const bWrap = document.getElementById('goalBoxSavedWrap'); if (bWrap) bWrap.style.display = m === 'box' ? '' : 'none';
      const lRow = document.getElementById('goalLockRow');
      if (lRow) lRow.style.display = '';
      updateGoalLockAmtWrap();
    }
    function setGoalLockBasis(val) {
      const b = val === 'saved' ? 'saved' : 'target';
      const inp = document.getElementById('goalLockBasis'); if (inp) inp.value = b;
      document.querySelectorAll('#goalLockBasisPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === b));
      const cw = document.getElementById('goalLockCustomWrap');
      if (cw) cw.style.display = b === 'saved' ? '' : 'none';
    }
    function updateGoalLockAmtWrap() {
      const w = document.getElementById('goalLockAmtWrap');
      const c = document.getElementById('goalLocked');
      const m = (document.getElementById('goalMode') || {}).value || 'card';
      if (w) w.style.display = (c && c.checked && m !== 'box') ? '' : 'none';
    }
    function toggleGoalLock(id) {
      const list = getGoals();
      const g = list.find(x => x.id === id);
      if (!g) return;
      g.locked = !g.locked;
      if (g.locked && (!g.card || g.card === 'باکس بلوبانک' || !isCardActiveName(g.card))) {
        g.card = resolveActiveCardName('');
      }
      saveGoals(list);
      renderGoalsList();
      renderWalletPlanPane();
      renderHome();
      showToast(g.locked ? ('هدف «' + g.title + '» روی کارت قفل شد') : ('قفل هدف «' + g.title + '» برداشته شد'));
    }
    function adjustGoalBox(id, sign) {
      const list = getGoals();
      const g = list.find(x => x.id === id);
      if (!g) return;
      openJibInputSheet({
        title: sign > 0 ? ('واریز به باکس «' + g.title + '»') : ('برداشت از باکس «' + g.title + '»'),
        placeholder: 'مبلغ به تومان',
        isMoney: true,
        onConfirm: function(raw) {
          const amt = parseNum(raw);
          if (amt <= 0) return;
          g.savedAmount = Math.max(0, (Number(g.savedAmount) || 0) + (sign * amt));
          saveGoals(list);
          renderGoalsList();
          showToast(sign > 0 ? (fmt(amt) + ' ت به باکس «' + g.title + '» اضافه شد') : (fmt(amt) + ' ت از باکس «' + g.title + '» کم شد'));
        }
      });
    }

    function openCardTransactions(cardName) {
      switchView('wallet');
      setWalletSubTab('tx');
      const sel = document.getElementById('filterTxAccount');
      if (sel) sel.value = cardName;
      filterTxCategory = '';
      filterTxBucket = '';
      resetTxPage();
      renderWallet();
    }
    function clearCardFilter() {
      const sel = document.getElementById('filterTxAccount');
      if (sel) sel.value = '';
      resetTxPage();
      renderWallet();
    }
    function renderWalletCardFilterBanner(accName) {
      const el = document.getElementById('walletCardFilterBanner');
      if (!el) return;
      if (!accName) { el.style.display = 'none'; el.innerHTML = ''; return; }
      const acc = state.accounts.find(a => a.name === accName);
      if (!acc) { el.style.display = 'none'; return; }
      el.style.display = 'flex';
      el.className = 'card-filter-banner';
      const safeNum = cardDigits(acc.cardNumber);
      el.innerHTML =
        '<div style="min-width:0;">' +
          '<div style="font-size:12.5px;font-weight:700;">کارت ' + escapeHtml(acc.name) + '، ' + maskAmt(fmtSigned(acc.currentBalance)) + ' ت</div>' +
          (safeNum.length >= 4 ? '<div style="font-size:11px;color:var(--muted);direction:ltr;text-align:right;margin-top:2px;font-variant-numeric:tabular-nums;">' + (isPrivacyOn ? ('•••• ' + safeNum.slice(-4)) : safeNum.replace(/(\d{4})(?=\d)/g, '$1 ')) + '</div>' : '') +
        '</div>' +
        '<div style="display:flex;gap:5px;flex-shrink:0;">' +
          (safeNum.length >= 4 ? '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="copyText(\'' + safeNum + '\', \'شماره کارت کپی شد\')">کپی شماره کارت</button>' : '') +
          '<button type="button" class="mini-btn" onclick="clearCardFilter()">همه ×</button>' +
        '</div>';
    }

    function setTxFilterBucket(bucket) {
      filterTxCategory = '';
      filterTxBucket = bucket || '';
      resetTxPage();
      setWalletSubTab('tx');
      renderWallet();
    }
    function clearTxCategoryAndBucket() {
      filterTxCategory = '';
      filterTxBucket = '';
      resetTxPage();
      renderWallet();
    }

    function getTopFrequentExpenses() {
      const freq = {};
      (state.transactions || []).forEach(t => {
        if (t.type !== 'هزینه' || t.category === 'قرض و دنگ') return;
        const lbl = normFa(t.notes || '').trim();
        if (!lbl || lbl.length < 2) return;
        if (!freq[lbl]) freq[lbl] = { count: 0, amount: t.amount, category: t.category, account: t.fromAccount, label: lbl };
        freq[lbl].count++;
      });
      return Object.values(freq).sort((a, b) => b.count - a.count).slice(0, 3);
    }
    function renderFreqChips(containerId, targetMode) {
      const box = document.getElementById(containerId);
      if (!box) return;
      if (targetMode === 'tx') {
        const isEditing = !!(document.getElementById('txEditId') && document.getElementById('txEditId').value);
        const curType = (document.getElementById('txType') || {}).value || 'هزینه';
        if (isEditing || curType !== 'هزینه') {
          box.style.display = 'none';
          box.innerHTML = '';
          return;
        }
      }
      const top3 = getTopFrequentExpenses();
      if (!top3.length) { box.style.display = 'none'; box.innerHTML = ''; return; }
      box.style.display = 'flex';
      box.innerHTML = top3.map((f, i) => {
        const txt = escapeHtml(f.label) + ' (' + fmt(f.amount) + ')';
        return '<button type="button" class="freq-chip" onclick="applyFreqChip(' + i + ', \'' + targetMode + '\')">' + txt + '</button>';
      }).join('');
    }
    function applyFreqChip(idx, targetMode) {
      const top3 = getTopFrequentExpenses();
      const f = top3[idx];
      if (!f) return;
      if (targetMode === 'voice') {
        const txt = f.amount + ' تومن از ' + (f.account || 'بلو') + ' بابت ' + f.label;
        document.getElementById('aiInputText').value = txt;
        runAiParse(false);
      } else {
        setTxType('هزینه', f.category);
        if (f.account) document.getElementById('txAccount').value = f.account;
        setMoneyInput('txAmount', f.amount);
        document.getElementById('txNotes').value = f.label;
        updateTxAmountWords();
      }
    }

    function copyInvoicePlainText() {
      const c = state.clients.find(x => x.id === (activeInvoiceClientId || activeClientId));
      if (!c) return;
      const period = document.getElementById('invPeriod').value;
      const showPending = document.getElementById('invShowPending').checked;
      // همان محاسبه بوم فاکتور: مانده قبلی + کارکرد دوره − دریافتی دوره
      const allWorks = state.workItems.filter(w => w.client === c.name);
      const allPays = state.payments.filter(p => p.client === c.name);
      const isSelMode = period === '__sel__' && Array.isArray(activeInvoiceWorkIds) && activeInvoiceWorkIds.length > 0;
      let ws = allWorks.filter(w => w.status !== 'لغو شده'), ps = allPays, priorBalance = 0;
      if (isSelMode) {
        const selSet = new Set(activeInvoiceWorkIds);
        ws = ws.filter(w => selSet.has(w.id));
        ps = [];
        priorBalance = 0;
      } else if (period) {
        ws = ws.filter(w => monthKeyFromDate(w.date) === period);
        ps = allPays.filter(p => monthKeyFromDate(p.date) === period);
        const priorBilled = allWorks.filter(w => { const mk = monthKeyFromDate(w.date); return mk && mk < period && (w.status === 'تحویل شده' || w.status === 'انجام شده'); }).reduce((s, w) => s + w.amount, 0);
        const priorPaid = allPays.filter(p => { const mk = monthKeyFromDate(p.date); return mk && mk < period; }).reduce((s, p) => s + p.amount, 0);
        priorBalance = priorBilled - priorPaid;
      }
      const billed = isSelMode ? ws : ws.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده');
      const periodBilledTotal = billed.reduce((s, w) => s + w.amount, 0);
      const periodPaidTotal = ps.reduce((s, p) => s + p.amount, 0);
      const finalTotalBalance = priorBalance + periodBilledTotal - periodPaidTotal;
      const periodTitle = isSelMode ? 'فاکتور انتخابی' : (period ? formatMonthLabel(period) : '');
      const lines = ['صورت‌حساب ' + getInvoiceBrandName() + ' — ' + c.name + (periodTitle ? (' (' + periodTitle + ')') : '')];
      if (!isSelMode && period && priorBalance !== 0) lines.push('مانده از قبل: ' + fmt(priorBalance) + ' تومان');
      billed.forEach((w, i) => lines.push(toFa(i + 1) + '. ' + w.title + ' — ' + fmt(w.amount) + ' تومان'));
      if (!isSelMode && showPending) {
        ws.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده').forEach(w => lines.push('• در جریان: ' + w.title));
      }
      if (!isSelMode && period && periodPaidTotal > 0) lines.push('دریافتی این دوره: ' + fmt(periodPaidTotal) + ' تومان');
      lines.push('مانده قابل پرداخت: ' + fmt(Math.max(0, finalTotalBalance)) + ' تومان');
      const mode = (document.getElementById('invCardMode') || {}).value || 'none';
      const holderName = ((document.getElementById('invCardHolder') || {}).value || '').trim();
      if (mode === 'saved') {
        const selVal = (document.getElementById('invSavedCardSelect') || {}).value || '';
        if (selVal && !selVal.includes('هنوز شماره کارتی')) {
          lines.push('شماره کارت: ' + selVal);
          if (holderName) lines.push('به نام: ' + holderName);
        }
      } else if (mode === 'manual') {
        const manVal = (document.getElementById('invCardManual') || {}).value || '';
        if (manVal) {
          lines.push('شماره کارت: ' + manVal);
          if (holderName) lines.push('به نام: ' + holderName);
        }
      }
      copyText(lines.join('\n'), 'متن آماده صورت‌حساب کپی شد');
    }

    function reconcileSubsWithTransactions() {
      if (!state || !Array.isArray(state.transactions)) return;
      // تا وقتی داده سرور نرسیده، چیزی را «حذف‌شده» فرض نکن (ولی حذف واقعی آخرین تراکنش باید اعمال شود)
      if (!state.transactions.length && !isTxDataReady()) return;
      const list = getSubs();
      const byId = {};
      state.transactions.forEach(t => { byId[t.id] = t; });
      let changed = false;
      list.forEach(sub => {
        const h = getSubHistory(sub);
        const before = JSON.stringify(h);
        Object.keys(h).forEach(ym => {
          const e = Object.assign({}, SUB_MONTH_BLANK, h[ym]);
          if (e.status !== 'company' && e.paidTxId && !byId[e.paidTxId]) { delete h[ym]; return; }
          if (e.paidTxId && byId[e.paidTxId]) e.paidAmount = Number(byId[e.paidTxId].amount) || 0;
          const alive = (e.reimbTxIds || []).filter(id => byId[id]);
          e.reimbTxIds = alive;
          e.reimbAmount = alive.reduce((a, id) => a + (Number(byId[id].amount) || 0), 0);
          if (e.status === 'reimbursed' && !alive.length) e.status = sub.companyCovered ? 'awaiting' : 'personal';
          h[ym] = e;
        });
        if (JSON.stringify(h) !== before || !sub.history) {
          sub.history = h;
          subSyncLegacy(sub);
          changed = true;
        }
      });
      if (changed) {
        lsSetArrayCached(SUBS_KEY, list);
        queueCloudExtrasSync('subscriptions', list);
      }
    }

    let activeWalletSubTab = 'tx';
    let filterTxCategory = '';

    function setSafeModeExplicit(on) {
      try { localStorage.setItem('cutkif_safe_mode', on ? '1' : '0'); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      const sw = document.getElementById('swSafeMode');
      if (sw) sw.classList.toggle('on', on);
      renderHome();
      requestAnimationFrame(() => syncSegmentedGlass(document.getElementById('btnSafeToggle')));
    }

    const PLAN_CAP_KEY = 'jib_active_plan_cap_v1';
    let activePlanCapsule = 'budgets';
    try {
      const _sc = localStorage.getItem(PLAN_CAP_KEY);
      if (['budgets', 'bills', 'subs', 'goals', 'locked', 'overtime'].includes(_sc)) activePlanCapsule = _sc;
    } catch (e) {}

    function setPlanCapsule(cap) { closeInfoTip();
      const valid = ['budgets', 'bills', 'subs', 'goals', 'locked', 'overtime'];
      let next = valid.includes(cap) ? cap : 'budgets';
      if (next === 'overtime' && document.body.classList.contains('hide-fixed-salary')) next = 'budgets';
      activePlanCapsule = next;
      try { localStorage.setItem(PLAN_CAP_KEY, activePlanCapsule); } catch (e) {}
      applyPlanCapsuleUI();
      if (activePlanCapsule === 'subs') {
        renderWalletSubsPane();
        const fx = getFxRates();
        if (!fx.usd && !fx.eur && navigator.onLine && config.apiUrl) refreshFxRates(false);
      } else if (activePlanCapsule === 'overtime' && typeof renderOvertimeSummaryCard === 'function') {
        renderOvertimeSummaryCard();
      }
    }

    function applyPlanCapsuleUI() {
      if (activePlanCapsule === 'overtime' && document.body.classList.contains('hide-fixed-salary')) {
        activePlanCapsule = 'budgets';
      }
      document.querySelectorAll('#planCapsulesBar .plan-cap-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cap === activePlanCapsule);
      });
      ['budgets', 'bills', 'subs', 'goals', 'locked', 'overtime'].forEach(k => {
        const panel = document.getElementById('planCapPanel_' + k);
        if (panel) panel.style.display = (k === activePlanCapsule) ? '' : 'none';
      });
      const _pp = document.getElementById('walletPanePlan');
      if (_pp && typeof syncAllSegmentedGlass === 'function') {
        requestAnimationFrame(() => syncAllSegmentedGlass(_pp, false));
      }
    }

    function setWalletSubTab(tab, planCap) { closeInfoTip();
      if (tab === 'subs') {
        tab = 'plan';
        planCap = 'subs';
      }
      const _validTabs = ['tx', 'debts', 'plan', 'report'];
      activeWalletSubTab = _validTabs.includes(tab) ? tab : 'tx';
      ['tx', 'debts', 'plan', 'report'].forEach(t => {
        const cap = t.charAt(0).toUpperCase() + t.slice(1);
        const btn = document.getElementById('segWallet' + cap);
        const pane = document.getElementById('walletPane' + cap);
        if (btn) btn.classList.toggle('active', t === activeWalletSubTab);
        if (pane) pane.style.display = (t === activeWalletSubTab) ? '' : 'none';
      });
      if (activeWalletSubTab === 'debts') {
        renderWalletDebtsPane();
      }
      if (activeWalletSubTab === 'plan') {
        if (planCap) activePlanCapsule = planCap;
        renderWalletPlanPane();
        setPlanCapsule(activePlanCapsule);
      }
      if (typeof v55PlaceReport === 'function') v55PlaceReport();
      if (activeWalletSubTab === 'report') { renderDailyAllowanceCard(); if (typeof renderMonthlyBillsReportCard === 'function') renderMonthlyBillsReportCard(); }
      const _wCap = activeWalletSubTab.charAt(0).toUpperCase() + activeWalletSubTab.slice(1);
      syncSegForBtn(document.getElementById('segWallet' + _wCap), true);
    }

    function setTxFilterCategory(cat) {
      filterTxCategory = cat || '';
      resetTxPage();
      setWalletSubTab('tx');
      renderWallet();
    }

    const PLAN_COLLAPSE_KEY = 'jib_plan_collapse_v1';
    function getPlanCollapsedMap() {
      try { const o = JSON.parse(localStorage.getItem(PLAN_COLLAPSE_KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
    }
    function togglePlanSection(key, forceOpen) {
      if (key === 'debts') {
        setWalletSubTab('debts');
        return;
      }
      setPlanCapsule(key || 'budgets');
    }
    function applyPlanCollapseUI() {
      applyPlanCapsuleUI();
    }
    function toggleBillEarlyLock(id) {
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return;
      const inf = billDueInfo(b);
      const targetYm = inf.ym || nextMonthKey(monthKeyFromDate(todayJalali()));
      if (b.earlyLockMonth === targetYm) {
        b.earlyLockMonth = '';
        if (b.earlyLockPrevLocked === false) b.locked = false;
        delete b.earlyLockPrevLocked;
        showToast('قفل زودهنگام «' + b.title + '» برداشته شد');
      } else {
        b.earlyLockPrevLocked = (b.locked !== false);
        b.earlyLockMonth = targetYm;
        b.locked = true;
        showToast('قسط «' + b.title + '» برای ' + (JALALI_MONTHS[Number(targetYm.split('/')[1]) - 1] || targetYm) + ' روی کارت ' + b.card + ' قفل شد');
      }
      saveLockedBills(list);
      renderAll();
    }
    function openBillActionSheet(id) {
      const b = getLockedBills().find(x => x.id === id);
      if (!b) return;
      const inf = billDueInfo(b);
      const idJs = escapeHtml(b.id).replace(/'/g, "\\'");
      const prog = billProgressText(b);
      const ymName = inf.ym ? (JALALI_MONTHS[Number(inf.ym.split('/')[1]) - 1] || inf.ym) : '';
      const hasPaidAny = Object.keys(billPaidMonths(b)).length > 0;
      const col = inf.finished ? 'var(--success)' : (inf.paid || inf.notStarted ? 'var(--success)' : (inf.daysLeft <= 0 ? 'var(--danger)' : (inf.daysLeft <= 3 ? 'var(--warn)' : 'var(--primary)')));
      document.getElementById('basTitle').textContent = b.title || 'جزئیات قسط';
      let acts = '';
      if (!inf.finished && !inf.paid && !inf.notStarted) {
        acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); payLockedBill(\'' + idJs + '\', { ym: \'' + escJsAttr(inf.ym) + '\' })">پرداخت قسط ' + escapeHtml(ymName) + ' + کسر از کارت</button>';
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); payLockedBillCustom(\'' + idJs + '\', \'' + escJsAttr(inf.ym) + '\')">پرداخت با مبلغ متفاوت</button>';
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); promptPartialBillPay(\'' + idJs + '\', \'' + escJsAttr(inf.ym) + '\')">پرداخت بخشی از قسط</button>';
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); payLockedBill(\'' + idJs + '\', { ym: \'' + escJsAttr(inf.ym) + '\', manual: true })">قبلاً پرداخت کرده بودم</button>';
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); toggleLockedBillLock(\'' + idJs + '\')">' + (b.locked !== false ? 'برداشتن قفل از کارت' : 'قفل مبلغ روی کارت') + '</button>';
      } else if (!inf.finished && inf.ym) {
        acts += '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'billActionSheet\'); payLockedBill(\'' + idJs + '\', { ym: \'' + escJsAttr(inf.ym) + '\' })">پرداخت زودهنگام قسط ' + escapeHtml(ymName) + ' + کسر از کارت</button>';
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); payLockedBillCustom(\'' + idJs + '\', \'' + escJsAttr(inf.ym) + '\')">پرداخت زودهنگام با مبلغ متفاوت</button>';
        const isEarlyLocked = b.earlyLockMonth === inf.ym;
        acts += '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); toggleBillEarlyLock(\'' + idJs + '\')">' + (isEarlyLocked ? ('برداشتن قفل زودهنگام ' + escapeHtml(ymName)) : ('قفل زودهنگام روی کارت برای ' + escapeHtml(ymName))) + '</button>';
        if (hasPaidAny) {
          acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); unpayLockedBill(\'' + idJs + '\')">لغو آخرین پرداخت ثبت‌شده</button>';
        }
      } else if (hasPaidAny) {
        acts += '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); unpayLockedBill(\'' + idJs + '\')">لغو آخرین پرداخت ثبت‌شده</button>';
      }
      document.getElementById('basBody').innerHTML =
        '<div class="bcd-hero">' +
          '<div class="bcd-bal" style="color:' + (inf.paid || inf.notStarted || inf.finished ? 'var(--text)' : 'var(--warn)') + ';">' + maskAmt(fmt(b.amount)) + ' <span style="font-size:12px;color:var(--muted);">تومان</span></div>' +
          '<div class="row-sub" style="margin-top:4px;">کارت ' + escapeHtml(b.card) + ' • روز ' + toFa(b.payDay || b.dueDay || 15) + ' هر ماه' + (prog ? (' • ' + escapeHtml(prog)) : '') + '</div>' +
          '<div class="row-sub" style="margin-top:4px;color:' + col + ';font-weight:700;">' + escapeHtml(billDueTag(inf)) + '</div>' +
        '</div>' +
        '<div class="bas-btn-stack">' +
          acts +
          '<div class="btn-row" style="margin-top:4px;">' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); editLockedBill(\'' + idJs + '\')">ویرایش</button>' +
            '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'billActionSheet\'); deleteLockedBill(\'' + idJs + '\')">حذف</button>' +
          '</div>' +
        '</div>';
      openSheet('billActionSheet');
    }
    function jumpToBillInWallet(id) {
      switchView('wallet');
      setWalletSubTab('plan');
      togglePlanSection('bills', true);
      setTimeout(() => openBillActionSheet(id), 120);
    }
    function renderPlanCycleSummaryCard() {
      const box = document.getElementById('planCycleSummaryCard');
      if (!box) return;
      const activeM = getActiveLockMonth();
      const mName = JALALI_MONTHS[Number(activeM.split('/')[1]) - 1] || activeM;
      let totalDue = 0, totalPaid = 0, remCount = 0;
      getLockedBills().forEach(b => {
        if (billIsFinished(b)) return;
        if (!billActiveIn(b, activeM) && !isBillPaid(b, activeM)) return;
        const full = Number(b.amount) || 0;
        const paid = isBillPaid(b, activeM)
          ? ((b.paidAmounts && Number(b.paidAmounts[activeM]) > 0) ? Number(b.paidAmounts[activeM]) : full)
          : billPaidPartialForMonth(b, activeM);
        totalDue += Math.max(full, paid);
        totalPaid += paid;
        if (!isBillPaid(b, activeM)) remCount++;
      });
      getSubs().filter(s => s.active !== false && !s.companyCovered).forEach(s => {
        const amt = subAmountToToman(s);
        if (!(amt > 0)) return;
        totalDue += amt;
        if (subMonthEntry(s, activeM)) totalPaid += amt;
        else remCount++;
      });
      if (totalDue <= 0) { box.innerHTML = ''; return; }
      const totalRem = Math.max(0, totalDue - totalPaid);
      const pct = Math.min(100, Math.round((totalPaid / Math.max(1, totalDue)) * 100));
      const freeBal = Math.max(0, getActiveTotalBalance() - getTotalLockedThisMonth());
      box.innerHTML =
        '<div class="card" style="padding:12px 14px;border-radius:18px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<span style="font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:5px;">خلاصه تعهدات ' + escapeHtml(mName) + ' ' +
              '<button type="button" class="info-tip-btn" aria-label="راهنما" onclick="event.stopPropagation(); toggleInfoTip(this, \'جمع اقساط ماهانه و اشتراک‌های شخصی این دوره (بر اساس چرخه حقوق). پرداخت هر مورد همچنان فقط با تأیید دستی خودت انجام می‌شود.\')">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
              '</button>' +
            '</span>' +
            '<span style="font-size:11.5px;color:' + (remCount === 0 ? 'var(--success)' : 'var(--muted)') + ';font-weight:700;">' + (remCount === 0 ? 'همه تسویه شد' : (toFa(remCount) + ' مورد مانده')) + '</span>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;">' +
            '<div style="background:rgba(148,163,184,0.06);border:1px solid var(--border);padding:8px;border-radius:12px;text-align:center;"><div style="font-size:10.5px;color:var(--muted);margin-bottom:2px;">پرداخت‌شده</div><div style="font-size:12.5px;font-weight:700;color:var(--success);font-variant-numeric:tabular-nums;">' + maskAmt(fmtCompact(totalPaid)) + ' ت</div></div>' +
            '<div style="background:rgba(148,163,184,0.06);border:1px solid var(--border);padding:8px;border-radius:12px;text-align:center;"><div style="font-size:10.5px;color:var(--muted);margin-bottom:2px;">مانده تعهد</div><div style="font-size:12.5px;font-weight:700;color:' + (totalRem > 0 ? 'var(--warn)' : 'var(--text)') + ';font-variant-numeric:tabular-nums;">' + maskAmt(fmtCompact(totalRem)) + ' ت</div></div>' +
            '<div style="background:rgba(148,163,184,0.06);border:1px solid var(--border);padding:8px;border-radius:12px;text-align:center;"><div style="font-size:10.5px;color:var(--muted);margin-bottom:2px;">آزاد برای خرج</div><div style="font-size:12.5px;font-weight:700;color:var(--primary);font-variant-numeric:tabular-nums;">' + maskAmt(fmtCompact(freeBal)) + ' ت</div></div>' +
          '</div>' +
          '<div class="goal-bar-track" style="height:5px;"><div class="goal-bar-fill" style="width:' + pct + '%;background:var(--success);"></div></div>' +
        '</div>';
    }
    function renderWalletPlanPane() {
      if (typeof renderPlanCycleSummaryCard === 'function') renderPlanCycleSummaryCard();
      if (typeof renderOvertimeSummaryCard === 'function') renderOvertimeSummaryCard();
      const bBox = document.getElementById('walletBillsInline');
      const gBox = document.getElementById('walletGoalsInline');
      const lBox = document.getElementById('walletLockedInline');
      if (bBox) {
        const allBills = getLockedBills().map(b => Object.assign({}, b, { _inf: billDueInfo(b) }))
          .sort((a, b) => (a._inf.finished - b._inf.finished) || (((a._inf.paid || a._inf.notStarted) ? 1 : 0) - ((b._inf.paid || b._inf.notStarted) ? 1 : 0)) || (a._inf.daysLeft - b._inf.daysLeft));
        const cntEl = document.getElementById('planCnt_bills');
        if (cntEl) cntEl.textContent = allBills.length ? toFa(allBills.length) : '';
        if (!allBills.length) {
          bBox.innerHTML = '<div class="card empty-state" style="padding:14px;">قسط ماهانه‌ای ثبت نکردی.</div>';
        } else {
          bBox.innerHTML = '<div class="tx-group-box">' + allBills.map(b => {
            const inf = b._inf;
            const idJs = escJsAttr(b.id);
            const isLocked = b.locked !== false && !inf.finished;
            const _curM = monthKeyFromDate(todayJalali());
            const _paidPart = typeof billPaidPartialForMonth === 'function' ? billPaidPartialForMonth(b, _curM) : 0;
            const _remPart = typeof billRemainingForMonth === 'function' ? billRemainingForMonth(b, _curM) : (Number(b.amount) || 0);
            const _hasPartial = !inf.finished && !inf.paid && _paidPart > 0 && _remPart > 0;
            const _dispAmt = _hasPartial ? _remPart : b.amount;
            const isUpcomingOnly = inf.paid || inf.notStarted || inf.finished;
            const col = inf.finished ? 'var(--success)' : (isUpcomingOnly ? 'var(--muted)' : (inf.daysLeft <= 0 ? 'var(--danger)' : (inf.daysLeft <= 3 ? 'var(--warn)' : 'var(--primary)')));
            const ymName = inf.ym ? (JALALI_MONTHS[Number(inf.ym.split('/')[1]) - 1] || inf.ym) : '';
            const hasPaidAny = Object.keys(billPaidMonths(b)).length > 0;
            return '<div class="row-card fintech-item"' + (inf.finished ? ' style="opacity:.68;"' : '') + '>' +
              '<div class="fintech-item-top" style="align-items:center;">' +
                '<div class="fintech-item-body tappable-body" onclick="openBillActionSheet(\'' + idJs + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(b.title) + '</span>' + (isLocked ? LOCK_ICON_SVG : '') + (inf.paid && !inf.finished ? '<span style="font-size:10px;color:var(--success);font-weight:700;">تسویه این ماه</span>' : '') + '</div>' +
                  '<div class="fintech-item-sub" style="color:' + col + ';font-weight:600;">' + escapeHtml(billDueTag(inf)) + '</div>' +
                  (_hasPartial ? '<div class="bill-partial-meta">پرداخت‌شده: ' + maskAmt(fmtShortToman(_paidPart)) + ' • مانده: ' + maskAmt(fmtShortToman(_remPart)) + '</div>' : '') +
                '</div>' +
                '<div class="task-row-end">' +
                  '<div class="fintech-item-amt" style="color:' + (isUpcomingOnly ? 'var(--muted)' : 'var(--warn)') + ';">' + maskAmt(fmt(_dispAmt)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
                  '<div class="row-more-wrap">' +
                    '<button type="button" class="row-more-btn" aria-label="گزینه‌های قسط" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                    '<div class="row-more-menu">' +
                      (!inf.finished && inf.ym ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); payLockedBill(\'' + idJs + '\', { ym: \'' + escJsAttr(inf.ym) + '\' })">' + (isUpcomingOnly ? ('پرداخت زودهنگام ' + escapeHtml(ymName)) : ('ثبت پرداخت ' + escapeHtml(ymName))) + '</button>' : '') +
                      (!inf.finished && !isUpcomingOnly ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); promptPartialBillPay(\'' + idJs + '\', \'' + escJsAttr(inf.ym) + '\')">پرداخت بخشی</button>' : '') +
                      (hasPaidAny ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); unpayLockedBill(\'' + idJs + '\')">لغو آخرین پرداخت</button>' : '') +
                      '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); editLockedBill(\'' + idJs + '\')">ویرایش</button>' +
                      '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteLockedBill(\'' + idJs + '\')">حذف</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
      if (gBox) {
        const goals = getGoals();
        if (!goals.length) {
          gBox.innerHTML = '<div class="card empty-state" style="padding:16px;">هنوز هدفی نساختی (مثلاً خرید لپ‌تاپ ۵۰ میلیون متصل به کارت پس‌انداز).</div>';
        } else {
          const remByCard = {};
          state.accounts.forEach(a => { remByCard[a.name] = Math.max(0, (a.currentBalance || 0) - getBaseLockedForCard(a.name)); });
          gBox.innerHTML = '<div class="tx-group-box">' + goals.map(g => {
            const target = Math.max(1, Number(g.target) || 1);
            const isBox = g.mode === 'box';
            const gid = escJsAttr(g.id);
            let alloc = 0;
            if (isBox) {
              alloc = Math.min(target, Math.max(0, Number(g.savedAmount) || 0));
            } else {
              const avail = remByCard[g.card] || 0;
              alloc = Math.min(avail, target);
              remByCard[g.card] = Math.max(0, avail - alloc);
            }
            const pct = Math.min(100, Math.round((alloc / target) * 100));
            const left = Math.max(0, target - alloc);
            return '<div class="row-card fintech-item goal-row-clean">' +
              '<div class="fintech-item-top" style="align-items:center;">' +
                '<div class="fintech-item-body tappable-body" onclick="editGoal(\'' + gid + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row">' +
                    '<span class="fintech-item-title">' + escapeHtml(g.title) + '</span>' +
                    (g.locked ? LOCK_ICON_SVG : '') +
                  '</div>' +
                  '<div class="fintech-item-sub">' + (isBox ? 'باکس بلوبانک' : ('کارت ' + escapeHtml(g.card))) + ' · ' + (left > 0 ? ('مانده ' + maskAmt(fmt(left)) + ' ت') : 'تکمیل شد ') + '</div>' +
                '</div>' +
                '<div class="task-row-end">' +
                  '<span class="goal-pct-pill">' + toFa(pct) + '٪</span>' +
                  '<div class="row-more-wrap">' +
                    '<button type="button" class="row-more-btn" aria-label="گزینه‌های هدف" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                    '<div class="row-more-menu">' +
                      (isBox ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); adjustGoalBox(\'' + gid + '\', 1)">+ واریز به باکس</button><button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); adjustGoalBox(\'' + gid + '\', -1)">− برداشت از باکس</button>' : '') +
                      '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); editGoal(\'' + gid + '\')">ویرایش</button>' +
                      '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteGoal(\'' + gid + '\')">حذف</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="goal-bar-track"><div class="goal-bar-fill" style="width:' + pct + '%"></div></div>' +
              '<div class="goal-clean-meta">' +
                '<span>' + maskAmt(fmt(alloc)) + ' ت</span>' +
                '<span>از ' + maskAmt(fmt(target)) + ' ت</span>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
      if (lBox) {
        // v59: فقط چیزهایی که الان واقعاً روی کارت قفل‌اند (قسط قفل‌شده، بدهی، هدف، قفل دلخواه، یادآور قفل‌شده)
        reconcileLockedBillsWithTransactions();
        const items = getLockItems();
        if (!items.length) {
          lBox.innerHTML = '<div class="card empty-state" style="padding:16px;">چیزی قفل نشده. با «+ قفل جدید» مبلغی را روی کارت رزرو کن یا یکی از اقساطت را قفل کن.</div>';
        } else {
          const tot = items.reduce((s, it) => s + (it.activeLock !== false ? it.amount : 0), 0);
          lBox.innerHTML = '<div class="tx-group-date"><span>جمع قفل‌شده</span><span>' + maskAmt(fmt(tot)) + ' ت</span></div><div class="tx-group-box">' + items.map(it => {
            const accObj = state.accounts.find(a => !a.archived && a.name === it.card);
            const accBal = accObj ? Math.max(0, accObj.currentBalance || 0) : 0;
            const deficit = (it.activeLock !== false && it.kind !== 'goal' && it.amount > accBal) ? (it.amount - accBal) : 0;
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(it.title) + '</span><span class="sub-co-tag">' + it.tag + '</span></div>' +
                  '<div class="fintech-item-sub">' + (it.card ? ('کارت ' + escapeHtml(it.card)) : '') + (it.sub ? ('، ' + it.sub) : '') +
                    (deficit > 0 ? ('، <span style="color:var(--danger);font-weight:700;">کسری ' + maskAmt(fmt(deficit)) + ' ت</span>') : '') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (it.activeLock === false ? 'var(--muted)' : 'var(--warn)') + ';">' + maskAmt(fmt(it.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" onclick="' + it.unlock + '">' + (it.kind === 'custom' ? 'آزاد کردن' : 'برداشتن قفل') + '</button></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
    
      const _cntG = document.getElementById('planCnt_goals');
      if (_cntG) { const _gl = getGoals(); _cntG.textContent = _gl.length ? toFa(_gl.length) : ''; }
      const _cntL = document.getElementById('planCnt_locked');
      if (_cntL) { const _li = getLockItems().filter(x => x.activeLock); _cntL.textContent = _li.length ? toFa(_li.length) : ''; }
      const _cntS = document.getElementById('planCnt_subs');
      if (_cntS) { const _sl = (typeof getSubs === 'function' ? getSubs() : []).filter(s => s.active !== false); _cntS.textContent = _sl.length ? toFa(_sl.length) : ''; }
      applyPlanCapsuleUI();
    }

    function renderWalletDebtsPane() {
      const dBox = document.getElementById('walletDebtsInline');
      if (!dBox) return;
      const allDebts = getDebts();
      const groups = groupDebtsByPerson(allDebts);
      const openGroups = groups.filter(g => g.openItems.length > 0);
      const settledGroups = groups.filter(g => g.openItems.length === 0 && g.settledItems.length > 0);
      const trips = getTrips();
      const tripSummaries = trips.map(t => ({ t, sum: computeTripSummary(t) }));
      const openTrips = tripSummaries.filter(x => x.sum.transfers.length > 0 || (x.t.expenses || []).length === 0);
      const settledTrips = tripSummaries.filter(x => x.sum.transfers.length === 0 && (x.t.expenses || []).length > 0);

      let dHtml = '';

      if (activeDebtsSubTab === 'trips') {
        const totalTripsSpent = tripSummaries.reduce((a, x) => a + (x.sum.totalSpent || 0), 0);
        const myTripsNet = tripSummaries.reduce((a, x) => a + (x.sum.myStat.net || 0), 0);
        const myNetCol = myTripsNet > 50 ? 'var(--success)' : (myTripsNet < -50 ? 'var(--danger)' : 'var(--text)');
        const myNetTxt = myTripsNet > 50 ? ('+' + maskAmt(fmt(myTripsNet))) : (myTripsNet < -50 ? ('−' + maskAmt(fmt(-myTripsNet))) : '۰');

        dHtml += '<div class="debts-hero-card">' +
          '<div class="debts-hero-lbl">وضعیت من در سفرها و دورهمی‌ها</div>' +
          '<div class="debts-hero-amt" style="color:' + myNetCol + ';"><bdi dir="ltr">' + myNetTxt + '</bdi><span>تومان</span></div>' +
          '<div class="debts-hero-grid">' +
            '<div class="debts-hero-col"><span class="debts-hero-sub-lbl">سفرهای باز</span><span class="debts-hero-sub-val">' + toFa(openTrips.length) + ' مورد</span></div>' +
            '<div class="debts-hero-col"><span class="debts-hero-sub-lbl">جمع کل هزینه‌ها</span><span class="debts-hero-sub-val">' + maskAmt(fmt(totalTripsSpent)) + ' ت</span></div>' +
          '</div>' +
        '</div>';

        dHtml += '<div class="segmented" style="margin-bottom:12px;">' +
          '<button type="button" class="seg-btn" onclick="setDebtsSubTab(\'persons\')">اشخاص (' + toFa(openGroups.length) + ')</button>' +
          '<button type="button" class="seg-btn active" onclick="setDebtsSubTab(\'trips\')">سفر و گروهی (' + toFa(openTrips.length) + ')</button>' +
        '</div>';

        dHtml += '<button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-bottom:12px;" onclick="openTripModal()">+ ساخت سفر یا دورهمی جدید</button>';

        if (!openTrips.length) {
          dHtml += '<div class="card empty-state" style="padding:18px;">سفر یا دورهمی بازی نداری. با دکمه بالا هزینه گروهی بساز.</div>';
        } else {
          dHtml += '<div class="tx-group-box">' + openTrips.map(({ t, sum }) => {
            const tid = escJsAttr(t.id);
            const net = sum.myStat.net || 0;
            const netCol = net > 50 ? 'var(--success)' : (net < -50 ? 'var(--danger)' : 'var(--muted)');
            const netTxt = net > 50 ? ('طلب تو ' + maskAmt(fmt(net))) : (net < -50 ? ('بدهی تو ' + maskAmt(fmt(-net))) : 'بدون بدهی');
            return '<div class="row-card debt-compact-card">' +
              '<div class="fintech-item-body tappable-body" onclick="openTripDetail(\'' + tid + '\')" role="button" tabindex="0">' +
                '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(t.title) + '</span></div>' +
                '<div class="fintech-item-sub">' + toFa(sum.members.length) + ' نفر · ' + toFa((t.expenses || []).length) + ' هزینه · جمع ' + maskAmt(fmt(sum.totalSpent)) + ' ت</div>' +
              '</div>' +
              '<div class="debt-compact-side">' +
                '<div class="fintech-item-amt" style="color:' + netCol + ';font-size:12px;">' + netTxt + '</div>' +
                '<button type="button" class="debt-settle-btn" onclick="openTripDetail(\'' + tid + '\')"><span>مدیریت</span></button>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }

        if (settledTrips.length) {
          dHtml += '<div class="debts-foot-row">' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="toggleSettledTripsArchive()">' + (showSettledTripsArchive ? 'بستن آرشیو تسویه‌شده‌ها' : ('آرشیو تسویه‌شده‌ها (' + toFa(settledTrips.length) + ')')) + '</button>' +
          '</div>';
          if (showSettledTripsArchive) {
            dHtml += '<div class="tx-group-box" style="margin-top:8px;opacity:0.84;">' + settledTrips.map(({ t, sum }) => {
              const tid = escJsAttr(t.id);
              return '<div class="row-card debt-compact-card">' +
                '<div class="fintech-item-body tappable-body" onclick="openTripDetail(\'' + tid + '\')" role="button" tabindex="0">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(t.title) + '</span><span class="plan-count-pill">تسویه</span></div>' +
                  '<div class="fintech-item-sub">' + toFa(sum.members.length) + ' نفر · جمع ' + maskAmt(fmt(sum.totalSpent)) + ' ت</div>' +
                '</div>' +
                '<div class="debt-compact-side">' +
                  '<button type="button" class="debt-settle-btn" onclick="openTripDetail(\'' + tid + '\')"><span>مشاهده</span></button>' +
                '</div>' +
              '</div>';
            }).join('') + '</div>';
          }
        }
      } else {
        const totalOwedToMe = openGroups.reduce((a, g) => a + g.owedToMe, 0);
        const totalOwedByMe = openGroups.reduce((a, g) => a + g.owedByMe, 0);
        const netAll = totalOwedToMe - totalOwedByMe;
        const netAllCol = netAll > 0 ? 'var(--success)' : (netAll < 0 ? 'var(--danger)' : 'var(--text)');
        const netAllTxt = netAll > 0 ? ('+' + maskAmt(fmt(netAll))) : (netAll < 0 ? ('−' + maskAmt(fmt(-netAll))) : '۰');

        dHtml += '<div class="debts-hero-card">' +
          '<div class="debts-hero-lbl">تراز کل قرض و دنگ</div>' +
          '<div class="debts-hero-amt" style="color:' + netAllCol + ';"><bdi dir="ltr">' + netAllTxt + '</bdi><span>تومان</span></div>' +
          '<div class="debts-hero-grid">' +
            '<div class="debts-hero-col"><span class="debts-hero-sub-lbl">طلب من از دیگران</span><span class="debts-hero-sub-val" style="color:var(--success);">' + maskAmt(fmt(totalOwedToMe)) + ' ت</span></div>' +
            '<div class="debts-hero-col"><span class="debts-hero-sub-lbl">بدهی من به دیگران</span><span class="debts-hero-sub-val" style="color:var(--danger);">' + maskAmt(fmt(totalOwedByMe)) + ' ت</span></div>' +
          '</div>' +
        '</div>';

        dHtml += '<div class="segmented" style="margin-bottom:12px;">' +
          '<button type="button" class="seg-btn active" onclick="setDebtsSubTab(\'persons\')">اشخاص (' + toFa(openGroups.length) + ')</button>' +
          '<button type="button" class="seg-btn" onclick="setDebtsSubTab(\'trips\')">سفر و گروهی (' + toFa(openTrips.length) + ')</button>' +
        '</div>';

        dHtml += '<button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-bottom:12px;" onclick="openDebtModal()">+ ثبت قرض یا دنگ جدید</button>';

        if (!openGroups.length) {
          dHtml += '<div class="card empty-state" style="padding:18px;">حساب بازی با کسی نداری. با دکمه بالا قرض یا دنگ ثبت کن.</div>';
        } else {
          dHtml += '<div class="tx-group-box">' + openGroups.map(g => {
            const pk = escJsAttr(g.key);
            const isLend = g.net > 0;
            const isZero = g.net === 0;
            const amtCol = isZero ? 'var(--muted)' : (isLend ? 'var(--success)' : 'var(--danger)');
            const titleTxt = isZero ? (escapeHtml(g.name) + ' (تراز صفر)') : (isLend ? (escapeHtml(g.name) + ' به من بدهکاره') : ('من به ' + escapeHtml(g.name) + ' بدهکارم'));
            let subTxt = '';
            if (g.owedToMe > 0 && g.owedByMe > 0) {
              subTxt = 'طلب ' + maskAmt(fmt(g.owedToMe)) + ' · بدهی ' + maskAmt(fmt(g.owedByMe));
            } else {
              const latest = g.openItems[0];
              subTxt = [latest.notes ? escapeHtml(latest.notes) : '', latest.date ? ('انجام ' + toFa(latest.date)) : '', latest.dueDate ? ('سررسید ' + toFa(latest.dueDate)) : ''].filter(Boolean).join(' · ');
            }
            return '<div class="row-card debt-compact-card">' +
              '<div class="fintech-item-body tappable-body" onclick="openDebtPersonSheet(\'' + pk + '\')" role="button" tabindex="0">' +
                '<div class="fintech-item-title-row">' +
                  '<span class="fintech-item-title">' + titleTxt + '</span>' +
                  '<span class="plan-count-pill">' + toFa(g.openItems.length) + ' مورد</span>' +
                  (g.anyLocked ? LOCK_ICON_SVG : '') +
                '</div>' +
                (subTxt ? '<div class="fintech-item-sub">' + subTxt + '</div>' : '') +
              '</div>' +
              '<div class="debt-compact-side">' +
                '<div class="fintech-item-amt" style="color:' + amtCol + ';">' + maskAmt(fmt(Math.abs(g.net))) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
                '<button type="button" class="debt-settle-btn" onclick="openDebtSettleSheet(\'' + pk + '\')"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>تسویه</span></button>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }

        if (settledGroups.length || openGroups.length) {
          dHtml += '<div class="debts-foot-row">' +
            (settledGroups.length ? '<button type="button" class="btn btn-soft btn-sm" onclick="toggleSettledPersonsArchive()">' + (showSettledPersonsArchive ? 'بستن آرشیو' : ('آرشیو تسویه‌شده‌ها (' + toFa(settledGroups.length) + ')')) + '</button>' : '') +
            (openGroups.length ? '<button type="button" class="btn btn-soft btn-sm" onclick="exportDongPng(\'all_debts\', \'\')">خروجی عکس</button>' : '') +
          '</div>';
        }
        if (showSettledPersonsArchive && settledGroups.length) {
          dHtml += '<div class="tx-group-box" style="margin-top:8px;opacity:0.84;">' + settledGroups.map(g => {
            const pk = escJsAttr(g.key);
            return '<div class="row-card debt-compact-card">' +
              '<div class="fintech-item-body tappable-body" onclick="openDebtPersonSheet(\'' + pk + '\')" role="button" tabindex="0">' +
                '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(g.name) + '</span><span class="plan-count-pill">تسویه</span></div>' +
                '<div class="fintech-item-sub">' + toFa(g.settledItems.length) + ' مورد تسویه‌شده</div>' +
              '</div>' +
              '<div class="debt-compact-side">' +
                '<button type="button" class="debt-settle-btn" onclick="openDebtPersonSheet(\'' + pk + '\')"><span>سابقه</span></button>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
        }
      }
      dBox.innerHTML = dHtml;
      if (typeof syncAllSegmentedGlass === 'function') {
        requestAnimationFrame(() => syncAllSegmentedGlass(dBox, false));
      }
    }
    function renderTasksTodayFocus() {
      const box = document.getElementById('tasksTodayFocus');
      if (!box) return;
      const items = [];
      (state.workItems || []).forEach(w => {
        if (!isWorkOpen(w) || !w.dueDate) return;
        const diff = daysUntilJalali(w.dueDate);
        if (diff <= 1) {
          items.push({
            diff: diff,
            title: w.title + ' (' + w.client + ')',
            tag: diff < 0 ? ('عقب‌افتاده ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'تحویل امروز' : 'تحویل فردا'),
            cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
            onClick: "openEditWork('" + w.id + "')"
          });
        }
      });
      getLockedBills().forEach(b => {
        const inf = billDueInfo(b);
        if (inf.paid || inf.finished || inf.notStarted || inf.daysLeft > 1) return;
        const diff = inf.daysLeft;
        items.push({
          diff: diff,
          title: b.title + (b.amount > 0 ? ('، ' + maskAmt(fmt(b.amount)) + ' ت') : ''),
          tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
          cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
          onClick: "setTasksSubTab('reminders')"
        });
      });
      getDebts().forEach(d => {
        if (d.settled || !d.dueDate) return;
        const diff = daysUntilJalali(d.dueDate);
        if (diff > 1) return;
        items.push({
          diff: diff,
          title: debtDueTitle(d) + (d.amount > 0 ? ('، ' + maskAmt(fmt(d.amount)) + ' ت') : ''),
          tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
          cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
          onClick: "setTasksSubTab('reminders')"
        });
      });
      (getReminders() || []).forEach(r => {
        if (r.done || !r.dueDate || remMergedIntoBill(r)) return;
        const diff = daysUntilJalali(r.dueDate);
        if (diff <= 1) {
          items.push({
            diff: diff,
            title: r.title + (r.amount > 0 ? ('، ' + maskAmt(fmt(r.amount)) + ' ت') : ''),
            tag: diff < 0 ? ('گذشته ' + toFa(Math.abs(diff)) + ' روز') : (diff === 0 ? 'امروز' : 'فردا'),
            cls: diff < 0 ? 'late' : (diff === 0 ? 'today' : 'soon'),
            onClick: "setTasksSubTab('reminders')"
          });
        }
      });
      items.sort((a, b) => a.diff - b.diff);
      if (!items.length) {
        box.innerHTML = '<div class="today-focus-card" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;"><span style="font-size:12px;font-weight:700;">اولویت امروز</span><span style="font-size:11.5px;color:var(--success);font-weight:600;">کار فوری یا قسطی برای امروز نداری </span></div>';
        return;
      }
      box.innerHTML = '<div class="today-focus-card">' +
        '<div class="today-focus-head"><span>اولویت امروز و فردا</span><span style="font-size:11px;color:var(--muted);">' + toFa(items.length) + ' مورد</span></div>' +
        items.slice(0, 5).map(it =>
          '<div class="today-focus-item" style="cursor:pointer;" onclick="' + it.onClick + '">' +
            '<span style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(it.title) + '</span>' +
            '<span class="today-focus-pill ' + it.cls + '">' + it.tag + '</span>' +
          '</div>'
        ).join('') +
      '</div>';
    }

    function renderGroupedTxHtml(txList, withActions) {
      if (!txList.length) return '';
      const today = todayJalali();
      const yest = shiftJalaliDate(today, -1);
      const groups = [];
      const map = {};
      txList.forEach(t => {
        const key = t.date || 'بدون تاریخ';
        if (!map[key]) { map[key] = []; groups.push(key); }
        map[key].push(t);
      });
      const dayNum = d => jalaliToApproxDays(d) || -1;
      groups.sort((x, y) => dayNum(y) - dayNum(x));
      return groups.map(d => {
        const arr = map[d];
        let inc = 0, exp = 0;
        arr.forEach(t => {
          const amt = Number(t.amount) || 0;
          if (t.type === 'هزینه') {
            if (t.category !== 'قرض و دنگ') exp += Math.max(0, amt - companyCoveredAmount(t));
          } else if (t.type === 'درآمد') {
            const co = getCompanyLinkInfo(t);
            if (!isReimbursementTx(t) && !isNonIncomeDeposit(t) && t.category !== 'قرض و دنگ' && !(co && co.role === 'reimb')) inc += amt - incomeLiabilityOf(t);
          }
        });
        const lbl = d === today ? 'امروز' : (d === yest ? 'دیروز' : dayLabelFa(d));
        const net = (inc > 0 ? '<span class="dn-inc">+' + maskAmt(fmt(inc)) + '</span>' : '') + (exp > 0 ? '<span class="dn-exp">−' + maskAmt(fmt(exp)) + '</span>' : '');
        return '<div class="tx-group-date"><span><span class="tx-day-lbl">' + lbl + '</span><span class="tx-day-cnt">' + toFa(arr.length) + ' مورد</span></span><span class="tx-day-net">' + net + '</span></div>' +
          '<div class="tx-group-box">' + arr.map(t => renderTxCardHtml(t, withActions)).join('') + '</div>';
      }).join('');
    }

    
    // ==================== تاریخ امروز هدر و تقویم ماهانه شمسی ====================
    const JALALI_WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
    let mcalYear = 1405, mcalMonth = 1, mcalSelectedDay = 1;

    function getTodayPersianDisplay() {
      const tStr = todayJalali();
      const p = parseJalaliParts(tStr) || [1405, 1, 1];
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const wd = JALALI_WEEKDAYS[new Date(gy, gm - 1, gd).getDay()] || '';
      const mName = JALALI_MONTHS[p[1] - 1] || '';
      return {
        short: wd + '، ' + toFa(p[2]) + ' ' + mName,
        full: wd + ' ' + toFa(p[2]) + ' ' + mName + ' ' + toFa(p[0])
      };
    }

    function renderHeaderTodayDate() {
      const el = document.getElementById('headerTodayDate');
      if (!el) return;
      const txt = getTodayPersianDisplay().short.replace('، ', ' ');
      el.innerHTML = '<svg class="topbar-cal-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><span>' + escapeHtml(txt) + '</span>';
    }

    function openMiniCalSheet() {
      const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      mcalYear = p[0]; mcalMonth = p[1]; mcalSelectedDay = p[2];
      renderMiniCal();
      openSheet('miniCalSheet');
    }

    function stepMiniCalMonth(delta) {
      mcalMonth += delta;
      if (mcalMonth > 12) { mcalMonth = 1; mcalYear++; }
      else if (mcalMonth < 1) { mcalMonth = 12; mcalYear--; }
      mcalSelectedDay = 1;
      renderMiniCal();
    }

    function jumpMiniCalToday() {
      const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      mcalYear = p[0]; mcalMonth = p[1]; mcalSelectedDay = p[2];
      renderMiniCal();
    }

    function selectMiniCalDay(day) {
      mcalSelectedDay = day;
      renderMiniCal();
    }

    function pad2(n) { return String(n).padStart(2, '0'); }

    function getMiniCalEventsForDay(jy, jm, jd) {
      const dStr = jy + '/' + pad2(jm) + '/' + pad2(jd);
      const bills = [];
      const calYm = jy + '/' + pad2(jm);
      const mDays = jalaliMonthDays(jy, jm);
      getLockedBills().forEach(b => {
        if (!billActiveIn(b, calYm)) return;
        if (Math.min(mDays, Math.max(1, Number(b.payDay || b.dueDay) || 15)) === jd) {
          const isPaid = isBillPaid(b, calYm);
          const kLbl = isPaid ? 'قسط پرداخت‌شده' : (b.locked === false ? 'قسط' : 'قسط قفل‌شده');
          bills.push({ id: b.id, navKind: 'bill', kind: kLbl, isPaid: isPaid, isCompany: false, title: b.title + ' (' + b.card + ')', amount: b.amount });
        }
      });
      getSubs().filter(s => s.active !== false).forEach(s => {
        if (Math.min(mDays, Math.max(1, Number(s.renewDay) || 1)) === jd) bills.push({ id: s.id, navKind: 'sub', kind: s.companyCovered ? 'اشتراک شرکتی' : 'اشتراک', isCompany: !!s.companyCovered, title: s.title + (s.currency !== 'IRT' ? ('، ' + formatSubOrigPrice(s)) : ''), amount: s.companyCovered ? 0 : subAmountToToman(s) });
      });
      const tasks = [];
      (state.workItems || []).forEach(w => {
        if (w.dueDate === dStr && w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده') {
          tasks.push({ id: w.id, navKind: 'work', kind: 'تحویل کار', title: w.title + ' (' + w.client + ')', amount: w.amount || 0 });
        }
      });
      getReminders().forEach(r => {
        if (r.dueDate === dStr && !r.done && !remMergedIntoBill(r)) {
          const isCal = r.kind === 'calendar' || (!(Number(r.amount) > 0) && !r.linkedBillId && !r.linkedDebtId);
          tasks.push({ id: r.id, navKind: 'reminder', kind: isCal ? 'یادآور تقویمی' : 'یادآور مالی', isCal: isCal, title: r.title, amount: isCal ? 0 : (r.amount || 0) });
        }
      });
      getDebts().filter(d => !d.settled && d.dueDate === dStr).forEach(d => {
        tasks.push({ id: d.id, navKind: 'debt', kind: d.type === 'owed_to_me' ? 'طلب' : 'بدهی', title: (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person, amount: d.amount || 0 });
      });
      const txs = (state.transactions || []).filter(t => t.date === dStr);
      return { bills, tasks, txs };
    }

    function renderMiniCal() {
      const titleEl = document.getElementById('mcalMonthTitle');
      const gridEl = document.getElementById('mcalGrid');
      const detEl = document.getElementById('mcalDayDetails');
      if (!gridEl) return;
      const showGreg = isShowGregorianEnabled();
      if (titleEl) {
        const jTit = (JALALI_MONTHS[mcalMonth - 1] || '') + ' ' + toFa(mcalYear);
        titleEl.innerHTML = showGreg
          ? ('<span>' + jTit + '</span><span class="mcal-greg-range">' + gregorianRangeLabelForJalaliMonth(mcalYear, mcalMonth) + '</span>')
          : jTit;
      }

      const todayP = parseJalaliParts(todayJalali()) || [0, 0, 0];
      const totalDays = jalaliMonthDays(mcalYear, mcalMonth);
      const [gy1, gm1, gd1] = jalaliToGregorian(mcalYear, mcalMonth, 1);
      // شنبه = 0 ... جمعه = 6
      const startOffset = (new Date(gy1, gm1 - 1, gd1).getDay() + 1) % 7;

      const wkHeaders = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(w => '<div class="mcal-wk">' + w + '</div>').join('');
      let cells = '';
      for (let i = 0; i < startOffset; i++) cells += '<div class="mcal-cell empty"></div>';
      for (let d = 1; d <= totalDays; d++) {
        const ev = getMiniCalEventsForDay(mcalYear, mcalMonth, d);
        const isToday = (mcalYear === todayP[0] && mcalMonth === todayP[1] && d === todayP[2]);
        const isSel = (d === mcalSelectedDay);
        const holName = typeof getIranHoliday === 'function' ? getIranHoliday(mcalYear, mcalMonth, d) : '';
        const isHol = !!holName;
        const dots =
          (ev.bills.length ? '<span class="mcal-dot bill"></span>' : '') +
          (ev.tasks.length ? '<span class="mcal-dot task"></span>' : '') +
          (ev.txs.length ? '<span class="mcal-dot tx"></span>' : '') +
          (isHol && holName !== 'جمعه' ? '<span class="mcal-dot hol"></span>' : '');
        let gSub = '';
        if (showGreg) {
          const [, ggm, ggd] = jalaliToGregorian(mcalYear, mcalMonth, d);
          const gLbl = ggd === 1 ? ('1 ' + (GREG_MONTHS_SHORT[ggm - 1] || '')) : String(ggd);
          gSub = '<span class="mcal-greg">' + gLbl + '</span>';
        }
        cells += '<button type="button" class="mcal-cell' + (showGreg ? ' has-greg' : '') + (isHol ? ' is-holiday' : '') + (isToday ? ' today' : '') + (isSel ? ' selected' : '') + '" title="' + escapeHtml(holName || '') + '" onclick="selectMiniCalDay(' + d + ')"><span>' + toFa(d) + '</span><span class="mcal-dots">' + dots + '</span>' + gSub + '</button>';
      }
      gridEl.innerHTML = wkHeaders + cells;

      if (detEl) {
        const selEv = getMiniCalEventsForDay(mcalYear, mcalMonth, mcalSelectedDay);
        const [sgy, sgm, sgd] = jalaliToGregorian(mcalYear, mcalMonth, mcalSelectedDay);
        const selTitle = (showGreg ? (jalaliWeekdayName(mcalYear, mcalMonth, mcalSelectedDay) + ' ') : '') +
          toFa(mcalSelectedDay) + ' ' + (JALALI_MONTHS[mcalMonth - 1] || '') + ' ' + toFa(mcalYear) +
          (showGreg ? ('، ' + formatGregorianDayShort(sgy, sgm, sgd)) : '');
        const rows = [];
        const chevSvg = '<svg class="mcal-ev-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
        const mcalRow = (badgeTxt, badgeCol, titleTxt, amtHtml, navKind, itemId) => (
          '<button type="button" class="row-card mcal-ev-btn" onclick="jumpFromMiniCal(\'' + escJsAttr(navKind || '') + '\', \'' + escJsAttr(itemId || '') + '\')">' +
            '<div class="mcal-ev-main">' +
              '<span class="mcal-ev-badge" style="color:' + badgeCol + ';">' + escapeHtml(badgeTxt) + '</span> ' +
              '<span class="mcal-ev-title">' + escapeHtml(titleTxt) + '</span>' +
            '</div>' +
            '<span class="mcal-ev-end">' + (amtHtml || '') + chevSvg + '</span>' +
          '</button>'
        );
        selEv.bills.forEach(b => rows.push(mcalRow(
          b.kind,
          b.isPaid ? 'var(--success)' : (b.isCompany ? 'var(--primary)' : 'var(--danger)'),
          b.title,
          '<strong style="font-size:12px;white-space:nowrap;' + ((b.isCompany || b.isPaid) ? 'color:var(--muted);' : '') + '">' + (b.isCompany ? 'سهم تو: ۰ ت' : (maskAmt(fmt(b.amount)) + ' ت')) + '</strong>',
          b.navKind, b.id
        )));
        selEv.tasks.forEach(tk => rows.push(mcalRow(
          tk.kind,
          tk.isCal ? 'var(--accent-cyan, var(--primary))' : 'var(--warn)',
          tk.title,
          tk.amount ? '<strong style="font-size:12px;white-space:nowrap;">' + maskAmt(fmt(tk.amount)) + ' ت</strong>' : '',
          tk.navKind, tk.id
        )));
        const zeroAmt = '<strong style="font-size:12px;white-space:nowrap;color:var(--muted);">۰ ت</strong>';
        selEv.txs.forEach(tx => {
          const link = getCompanyLinkInfo(tx);
          if (link && link.role === 'paid') {
            if (link.status === 'reimbursed' && link.covered >= tx.amount) {
              rows.push(mcalRow('تسویه شرکتی', 'var(--primary)', 'اشتراک ' + link.title + ' — پرداخت و بازپرداخت شد (نه خرج، نه درآمد)', zeroAmt, 'tx', tx.id));
            } else if (link.status === 'awaiting' || link.status === 'reimbursed') {
              const rest = tx.amount - link.covered;
              rows.push(mcalRow('طلب از شرکت', 'var(--primary)', 'اشتراک ' + link.title + ' — منتظر بازپرداخت (' + maskAmt(fmt(link.status === 'awaiting' ? tx.amount : tx.amount - link.reimbSum)) + ' ت)', rest > 0 ? '<strong style="font-size:12px;white-space:nowrap;color:var(--danger);">−' + maskAmt(fmt(rest)) + ' ت</strong>' : zeroAmt, 'tx', tx.id));
            } else {
              rows.push(mcalRow('هزینه', 'var(--danger)', tx.notes || tx.category, '<strong style="font-size:12px;white-space:nowrap;color:var(--danger);">−' + maskAmt(fmt(tx.amount)) + ' ت</strong>', 'tx', tx.id));
            }
            return;
          }
          if (link && link.role === 'reimb') {
            if (selEv.txs.some(x => x.id === link.paidTxId)) return;
            rows.push(mcalRow('بازپرداخت شرکت', 'var(--primary)', 'اشتراک ' + link.title + ' (جبران پرداخت قبلی)', zeroAmt, 'tx', tx.id));
            return;
          }
          const isReimbTx = isReimbursementTx(tx);
          const isNonIncTx = !isReimbTx && isNonIncomeDeposit(tx);
          const lbl = isReimbTx ? 'بازپرداخت' : (isNonIncTx ? 'واریز غیردرآمدی' : tx.type);
          const col = (isReimbTx || isNonIncTx) ? 'var(--primary)' : (tx.type === 'درآمد' ? 'var(--success)' : (tx.type === 'انتقال' ? 'var(--primary)' : 'var(--danger)'));
          const sign = isReimbTx ? '↺ ' : (tx.type === 'درآمد' ? '+' : (tx.type === 'انتقال' ? '⇄ ' : '−'));
          rows.push(mcalRow(lbl, col, tx.notes || tx.category, '<strong style="font-size:12px;white-space:nowrap;color:' + col + ';">' + sign + maskAmt(fmt(tx.amount)) + ' ت</strong>', 'tx', tx.id));
        });
        const selHol = typeof getIranHoliday === 'function' ? getIranHoliday(mcalYear, mcalMonth, mcalSelectedDay) : '';
        const holBadge = selHol ? (' <span class="mcal-hol-pill">' + escapeHtml(selHol) + '</span>') : '';
        const holBillWarn = (selHol && selEv.bills.some(b => !b.isPaid))
          ? '<div class="mcal-hol-warn">سررسید قسط یا اشتراک در روز تعطیل رسمی افتاده است؛ بهتر است یک روز زودتر پرداخت کنی.</div>'
          : '';
        detEl.innerHTML = '<div style="font-size:12px;font-weight:700;margin-bottom:8px;color:var(--muted);display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>رویدادهای ' + selTitle + '</span>' + holBadge + '</div><button type="button" class="mini-btn" style="color:var(--accent-cyan, var(--primary));" onclick="openCalendarReminderForDay(' + mcalYear + ',' + mcalMonth + ',' + mcalSelectedDay + ')">+ یادآوری این روز</button></div>' + holBillWarn +
          (rows.length ? '<div class="tx-group-box">' + rows.join('') + '</div>' : '<div class="card empty-state" style="padding:12px;font-size:12px;">موردی برای این روز ثبت نشده است.</div>');
      }
    }


    function jumpFromMiniCal(navKind, itemId) {
      closeSheet('miniCalSheet');
      const scrollTarget = (sel) => setTimeout(() => {
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
      if (navKind === 'bill') {
        switchView('wallet');
        if (typeof setWalletSubTab === 'function') setWalletSubTab('plan');
        if (typeof togglePlanSection === 'function') togglePlanSection('bills', true);
        scrollTarget('#walletBillsInline');
      } else if (navKind === 'sub') {
        switchView('wallet');
        if (typeof setWalletSubTab === 'function') setWalletSubTab('subs');
        scrollTarget('#walletSubsInline');
      } else if (navKind === 'debt') {
        switchView('wallet');
        if (typeof setWalletSubTab === 'function') setWalletSubTab('plan');
        if (typeof togglePlanSection === 'function') togglePlanSection('debts', true);
        scrollTarget('#walletDebtsInline');
      } else if (navKind === 'reminder') {
        switchView('tasks');
        if (typeof setTasksSubTab === 'function') setTasksSubTab('reminders');
        scrollTarget('#remindersList');
      } else if (navKind === 'work') {
        switchView('tasks');
        if (typeof setTasksSubTab === 'function') setTasksSubTab('works');
        scrollTarget('#worksList');
      } else if (navKind === 'tx') {
        switchView('home');
        if (itemId && typeof openTxDetailSheet === 'function') {
          setTimeout(() => openTxDetailSheet(itemId), 140);
        } else {
          scrollTarget('#recentTxList');
        }
      }
    }

    // ==================== v54: ابزارهای رابط کاربری (سیستم طراحی) ====================
    function haptic(ms) {
      try {
        if (!navigator.vibrate) return;
        // قبل از اولین لمس کاربر، مرورگر لرزش را مسدود می‌کند و خطا در کنسول می‌نویسد
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
        navigator.vibrate(ms || 12);
      } catch (e) {}
    }
    // مبلغ فشرده: ۵۰٫۶ میلیون / ۱٫۲ میلیارد / ۸۵۰ هزار
    function fmtCompact(n) {
      const num = Number(n) || 0, v = Math.abs(num), sign = num < 0 ? '−' : '';
      const one = x => toFa(String(Math.round(x * 10) / 10).replace('.', '٫'));
      if (v >= 1e9) return sign + one(v / 1e9) + ' میلیارد';
      if (v >= 1e6) return sign + one(v / 1e6) + ' میلیون';
      if (v >= 1e4) return sign + toFa(Math.round(v / 1e3)) + ' هزار';
      return sign + fmt(v);
    }
    function fmtShortToman(n) {
      const num = Number(n) || 0, v = Math.abs(num), sign = num < 0 ? '−' : '';
      const one = x => {
        const r = Math.round(x * 10) / 10;
        return toFa((r % 1 === 0 ? String(Math.round(r)) : String(r)).replace('.', '٫'));
      };
      if (v >= 1e9) return sign + one(v / 1e9) + ' م‌د';
      if (v >= 1e6) return sign + one(v / 1e6) + ' م';
      if (v >= 1e3) return sign + toFa(Math.round(v / 1e3)) + ' ه';
      return sign + fmt(v);
    }
    function cardDigits(num) { return toEn(String(num || '')).replace(/\D/g, ''); }
    const V54_COPY_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const V54_CAT_ICONS = {
      food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
      ride: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/><line x1="5" y1="12" x2="19" y2="12"/>',
      health: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
      shop: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
      bill: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      work: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
      loan: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      other: '<circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/><circle cx="5" cy="12" r="1.4"/>',
      salary: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
      project: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      interest: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
      income: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
      transfer: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      reimb: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'
    };
    const V54_CAT_COLORS = { food: '#F97316', ride: '#0EA5E9', health: '#EC4899', shop: '#A855F7', bill: '#F59E0B', work: '#6366F1', loan: '#14B8A6', other: '#94A3B8', salary: '#22C55E', project: '#22C55E', interest: '#22C55E', income: '#22C55E', transfer: '#4F7CFF', reimb: '#4F7CFF' };
    function v54Soft(hex, a) {
      const n = parseInt(String(hex).replace('#', ''), 16) || 0;
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    function catKeyFor(cat, kind) {
      const c = String(cat || '');
      if (kind === 'tr') return 'transfer';
      if (kind === 'reimb') return 'reimb';
      if (kind === 'inc') {
        if (/حقوق/.test(c)) return 'salary';
        if (/پروژه|کارفرما/.test(c)) return 'project';
        if (/سود/.test(c)) return 'interest';
        if (/قرض|دنگ/.test(c)) return 'loan';
        if (/بازپرداخت/.test(c)) return 'reimb';
        return 'income';
      }
      if (/کارت به کارت/.test(c)) return 'transfer';
      if (/قرض|دنگ/.test(c)) return 'loan';
      if (/خوراک|غذا|رستوران|کافه|ناهار|شام|میوه|سوپر/.test(c)) return 'food';
      if (/رفت|تاکسی|اسنپ|بنزین|مترو|ماشین/.test(c)) return 'ride';
      if (/دارو|درمان|پزشک|دکتر/.test(c)) return 'health';
      if (/خرید|پوشاک|لباس/.test(c)) return 'shop';
      if (/قسط|قبض|اشتراک|اینترنت|اجاره/.test(c)) return 'bill';
      if (/تجهیزات|کار/.test(c)) return 'work';
      return 'other';
    }
    function catIconHtml(key) {
      const col = V54_CAT_COLORS[key] || V54_CAT_COLORS.other;
      return '<div class="tx-ico-circle cat-ico" style="background:' + v54Soft(col, 0.16) + ';color:' + col + ';">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + (V54_CAT_ICONS[key] || V54_CAT_ICONS.other) + '</svg></div>';
    }
    const V54_WEEKDAYS = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
    const V54_MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    function dayLabelFa(d) {
      const p = parseJalaliParts(d);
      if (!p) return toFa(d || 'بدون تاریخ');
      let wd = '';
      try { const g = jalaliToGregorian(p[0], p[1], p[2]); wd = V54_WEEKDAYS[new Date(g[0], g[1] - 1, g[2]).getDay()] || ''; } catch (e) {}
      const cur = parseJalaliParts(todayJalali());
      return (wd ? wd + ' ' : '') + toFa(p[2]) + ' ' + (V54_MONTHS[p[1] - 1] || '') + (cur && cur[0] !== p[0] ? ' ' + toFa(p[0]) : '');
    }
    const V54_EMPTY_ICONS = {
      card: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><line x1="2.5" y1="10" x2="21.5" y2="10"/>',
      tx: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
      user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      task: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'
    };
    function emptyStateHtml(icon, text, btnLabel, btnJs) {
      return '<div class="card empty-state v54-empty">' +
        '<div class="v54-empty-ico"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (V54_EMPTY_ICONS[icon] || V54_EMPTY_ICONS.tx) + '</svg></div>' +
        '<div class="v54-empty-txt">' + text + '</div>' +
        (btnLabel ? '<button type="button" class="btn btn-primary btn-sm" onclick="' + btnJs + '">' + btnLabel + '</button>' : '') +
      '</div>';
    }
    function avatarColorFor(name) {
      const pal = ['#4F7CFF', '#22C55E', '#F97316', '#A855F7', '#EC4899', '#14B8A6', '#F59E0B', '#0EA5E9'];
      let h = 0; const s = String(name || '');
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
      return pal[h % pal.length];
    }

    // ---- دکمه + : لمس = منوی ثبت سریع، نگه‌داشتن = ضبط صدا ----
    function startVoiceCapture() {
      openAiVoiceSheet();
      try { toggleVoiceRec(); } catch (e) {}
    }
    function startVoiceFromQuick() { closeSheet('quickSheet'); startVoiceCapture(); }
    let _fabLongFired = false;
    function fabTap(e) {
      if (_fabLongFired) { _fabLongFired = false; if (e) e.preventDefault(); return; }
      openQuickMenu();
    }
    function setupFabLongPress() {
      const fab = document.getElementById('fabCenter');
      if (!fab || fab.dataset.lpBound === '1') return;
      fab.dataset.lpBound = '1';
      let timer = null, sx = 0, sy = 0;
      const fire = () => { timer = null; _fabLongFired = true; haptic(30); startVoiceCapture(); };
      const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
      fab.addEventListener('touchstart', function(e) {
        const t = e.touches[0]; sx = t.clientX; sy = t.clientY;
        _fabLongFired = false; cancel(); timer = setTimeout(fire, 480);
      }, { passive: true });
      fab.addEventListener('touchmove', function(e) {
        const t = e.touches[0];
        if (Math.abs(t.clientX - sx) > 12 || Math.abs(t.clientY - sy) > 12) cancel();
      }, { passive: true });
      fab.addEventListener('touchend', function(e) {
        cancel();
        // کلیک مصنوعی بعد از نگه‌داشتن نباید روی پس‌زمینه شیت بیفتد و آن را ببندد
        if (_fabLongFired) { e.preventDefault(); setTimeout(() => { _fabLongFired = false; }, 450); }
      });
      fab.addEventListener('touchcancel', cancel);
      fab.addEventListener('mousedown', function(e) { if (e.button !== 0) return; _fabLongFired = false; cancel(); timer = setTimeout(fire, 520); });
      fab.addEventListener('mouseup', cancel);
      fab.addEventListener('mouseleave', cancel);
      fab.addEventListener('contextmenu', function(e) { e.preventDefault(); });
    }
    setupFabLongPress();

    // ---- سوایپ تراکنش‌ها: به چپ = ویرایش، به راست = حذف ----
    (function setupTxSwipe() {
      const OPEN = 84;
      let st = null;
      function closeAll(except) {
        document.querySelectorAll('.tx-swipe.sw-open').forEach(w => {
          if (w === except) return;
          w.classList.remove('sw-open'); w.dataset.off = '0';
          setTimeout(() => { if (!w.classList.contains('sw-open')) w.classList.remove('sw-active'); }, 260);
          const r = w.querySelector('.tx-row-tap'); if (r) r.style.transform = '';
        });
      }
      window.closeTxSwipes = closeAll;
      document.addEventListener('touchstart', function(e) {
        const tgt = e.target && e.target.closest ? e.target : null;
        const row = tgt ? tgt.closest('.tx-swipe > .tx-row-tap') : null;
        if (!row) { if (!tgt || !tgt.closest('.tx-swipe-act')) closeAll(null); st = null; return; }
        const t = e.touches[0], w = row.parentNode;
        st = { w: w, row: row, x0: t.clientX, y0: t.clientY, lock: '', off: 0, base: w.classList.contains('sw-open') ? (parseFloat(w.dataset.off) || 0) : 0 };
      }, { passive: true });
      document.addEventListener('touchmove', function(e) {
        if (!st) return;
        const t = e.touches[0], dx = t.clientX - st.x0, dy = t.clientY - st.y0;
        if (!st.lock) {
          if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
          st.lock = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
          if (st.lock === 'x') { closeAll(st.w); st.row.style.transition = 'none'; st.w.classList.add('sw-active'); }
        }
        if (st.lock !== 'x') return;
        const off = Math.max(-OPEN * 1.35, Math.min(OPEN * 1.35, st.base + dx));
        st.off = off;
        st.row.style.transform = 'translateX(' + off + 'px)';
      }, { passive: true });
      function end() {
        if (!st) return;
        const s = st; st = null;
        if (s.lock !== 'x') return;
        s.row.style.transition = '';
        window._txSwipeSuppressUntil = Date.now() + 380;
        let snap = 0;
        if (s.off <= -OPEN * 0.5) snap = -OPEN;
        else if (s.off >= OPEN * 0.5) snap = OPEN;
        s.row.style.transform = snap ? 'translateX(' + snap + 'px)' : '';
        s.w.dataset.off = String(snap);
        s.w.classList.toggle('sw-open', !!snap);
        if (!snap) setTimeout(() => { if (!s.w.classList.contains('sw-open')) s.w.classList.remove('sw-active'); }, 260);
        if (snap) haptic(8);
      }
      document.addEventListener('touchend', end, { passive: true });
      document.addEventListener('touchcancel', end, { passive: true });
      document.addEventListener('click', function(e) {
        const tgt = e.target && e.target.closest ? e.target : null;
        if (!tgt) return;
        const inSwipe = tgt.closest('.tx-swipe');
        if (inSwipe && !tgt.closest('.tx-swipe-act') && Date.now() < (window._txSwipeSuppressUntil || 0)) { e.stopPropagation(); e.preventDefault(); return; }
        if (tgt.closest('.tx-swipe.sw-open > .tx-row-tap')) { e.stopPropagation(); e.preventDefault(); closeAll(null); return; }
        if (tgt.closest('.tx-swipe-act')) setTimeout(() => closeAll(null), 0);
      }, true);
    })();

    // ---- فیلترهای کیف پول (شیت + چیپ‌های فعال) ----
    function renderTxFilterChips(fMonth, fAcc) {
      const typeNames = { 'هزینه': 'فقط هزینه‌ها', 'درآمد': 'فقط درآمدها', 'غیردرآمدی': 'فقط غیردرآمدی‌ها', 'انتقال': 'فقط انتقال‌ها' };
      const bucketNames = { work: 'هزینه کاری', bills: 'قسط و اشتراک', daily: 'خرج روزمره', income: 'کل درآمد' };
      const chips = [];
      if (fMonth) chips.push(['month', formatMonthLabel(fMonth)]);
      if (activeTxFilterType) chips.push(['type', typeNames[activeTxFilterType] || activeTxFilterType]);
      if (filterTxCategory) chips.push(['cat', 'دسته: ' + filterTxCategory]);
      else if (filterTxBucket) chips.push(['bucket', bucketNames[filterTxBucket] || filterTxBucket]);
      const n = chips.length + (fAcc ? 1 : 0);
      const box = document.getElementById('txActiveChips');
      if (box) box.innerHTML = chips.map(c => '<button type="button" class="achip" onclick="clearTxFilterChip(\'' + c[0] + '\')">' + escapeHtml(c[1]) + ' <b>×</b></button>').join('') +
        (n > 1 ? '<button type="button" class="achip clear-all" onclick="clearAllTxFilters()">پاک کردن همه</button>' : '');
      const btn = document.getElementById('txFilterBtn');
      if (btn) btn.classList.toggle('has', n > 0);
      const cnt = document.getElementById('txFilterCount');
      if (cnt) cnt.textContent = n ? toFa(n) : '';
      return n;
    }
    function clearTxFilterChip(k) {
      if (k === 'type') { setTxFilterType(''); return; }
      if (k === 'month') { const el = document.getElementById('filterTxMonth'); if (el) el.value = ''; }
      else { filterTxCategory = ''; filterTxBucket = ''; }
      resetTxPage(); renderWallet();
    }
    function clearAllTxFilters(withSearch) {
      ['filterTxMonth', 'filterTxAccount'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      filterTxCategory = ''; filterTxBucket = '';
      if (withSearch) { const s = document.getElementById('searchTx'); if (s) s.value = ''; }
      setTxFilterType('');
    }
    // ---- فیلترهای کارها ----

    function renderHome() {
      renderHeaderTodayDate();
      renderHomeDueBanner();
      const visibleAccs = state.accounts.filter(a => !a.archived);
      const cards = getOrderedCards(visibleAccs);
      renderNewMonthBanner();
      const safeOn = isSafeModeOn();
      const totalLocked = getTotalLockedThisMonth();
      const totalBal = getActiveTotalBalance();
      const heroDeficit = Math.max(0, totalLocked - Math.max(0, totalBal));
      const heroDisp = safeOn ? Math.max(0, totalBal - totalLocked) : totalBal;
      const curM = monthKeyFromDate(todayJalali());
      const curMTxs = state.transactions.filter(x => isDateInActiveFinanceCycle(x.date));
      const mInc = realIncomeOf(curMTxs);
      const mExp = netExpenseOf(curMTxs);

      const optAll = document.getElementById('safeOptAll');
      const optFree = document.getElementById('safeOptFree');
      const hLbl = document.getElementById('heroBalLabel');
      if (optAll) optAll.classList.toggle('active', !safeOn);
      if (optFree) optFree.classList.toggle('active', safeOn);
      if (hLbl) hLbl.textContent = safeOn ? 'موجودی قابل خرج' : 'جمع کل موجودی';
      const hLockSub = document.getElementById('heroLockedSub');
      if (hLockSub) {
        if (safeOn && totalLocked > 0) {
          hLockSub.style.display = 'inline-flex';
          hLockSub.textContent = heroDeficit > 0
            ? ('کسری تا تکمیل قفل‌شده‌ها: ' + maskAmt(fmt(heroDeficit)) + ' تومان')
            : (maskAmt(fmt(totalLocked)) + ' تومان قفل‌شده کسر شده');
        } else {
          hLockSub.style.display = 'none';
          hLockSub.textContent = '';
        }
      }
      document.getElementById('heroTotal').innerHTML = maskAmt(fmtSigned(heroDisp)) + ' <span class="hero-unit">تومان</span>';
      const _hmInc = document.getElementById('heroMonthInc');
      if (_hmInc) _hmInc.textContent = maskAmt(fmt(mInc)) + ' تومان';
      const _hmExp = document.getElementById('heroMonthExp');
      if (_hmExp) _hmExp.textContent = maskAmt(fmt(mExp)) + ' تومان';
      const da = computeDailyAllowance();
      const dBar = document.getElementById('heroDailyBudgetBar');
      const dVal = document.getElementById('heroDailyBudgetVal');
      const rBar = document.getElementById('heroRhythmBar');
      const tAmt = document.getElementById('heroTodayAmt');
      const tSub = document.getElementById('heroTodaySub');
      if (dVal) dVal.textContent = maskAmt(fmt(Math.max(0, da.capRemaining || da.remaining))) + ' تومان';
      if (dBar) {
        if (da.spendCap > 0) {
          dBar.style.display = '';
          const capPct = Math.min(100, Math.round((da.cycleSpent / Math.max(1, da.spendCap)) * 100));
          const isOverCap = da.cycleSpent > da.spendCap;
          const fillColor = isOverCap ? 'var(--danger)' : (capPct >= 82 ? 'var(--warn)' : 'var(--primary)');
          const dailyEst = Math.max(0, Math.floor(da.capRemaining / Math.max(1, da.daysLeft)));
          dBar.classList.toggle('over', isOverCap);
          dBar.classList.toggle('tight', !isOverCap && capPct >= 82);
          if (tAmt) {
            tAmt.innerHTML = maskAmt(fmtCompact(isOverCap ? (da.cycleSpent - da.spendCap) : da.capRemaining)) + ' <span class="hero-unit">' + (isOverCap ? 'تومان اضافه' : 'تومان مانده') + '</span>';
            tAmt.classList.toggle('is-zero', isOverCap);
          }
          if (rBar) {
            rBar.innerHTML = '<div class="hero-cap-bar"><div class="hero-cap-fill" style="width:' + capPct + '%;background:' + fillColor + ';"></div></div>';
          }
          if (tSub) {
            tSub.textContent = isOverCap
              ? ('از سقف ' + maskAmt(fmtCompact(da.spendCap)) + ' تومانی این ماه عبور کردی')
              : (maskAmt(fmtCompact(da.cycleSpent)) + ' از ' + maskAmt(fmtCompact(da.spendCap)) + ' خرج شده — حدود ' + maskAmt(fmtCompact(dailyEst)) + ' در روز برای ' + toFa(da.daysLeft) + ' روز مانده');
          }
        } else {
          dBar.style.display = 'none';
        }
      }
      if (typeof renderHomeOnboarding === 'function') renderHomeOnboarding();

      const cardsBox = document.getElementById('bankCardsList');
      cardsBox.innerHTML = !cards.length
        ? emptyStateHtml('card', 'هنوز کارتی ثبت نشده؛ کارت‌هایت را اضافه کن تا موجودی و «قابل خرج امروز» حساب شود.', '+ افزودن کارت', "openAccountModal('کارت بانکی')")
        : cards.map((a, idx) => {
          const lk = getLockedForCard(a.name);
          const bal = Number(a.currentBalance) || 0;
          const cDef = Math.max(0, lk - Math.max(0, bal));
          const dispBal = safeOn ? Math.max(0, bal - lk) : bal;
          const digits = cardDigits(a.cardNumber);
          const nameJs = escapeHtml(a.name).replace(/'/g, "\\'");
          const idJs = escapeHtml(a.id).replace(/'/g, "\\'");
          const numTxt = digits.length >= 4
            ? (isPrivacyOn
                ? ('<span class="bc-full-num" dir="ltr">•••• <strong class="bc-last4">' + digits.slice(-4) + '</strong></span>')
                : ('<span class="bc-full-num">' + digits.replace(/(\d{4})(?=\d)/g, '$1 ') + '</span>'))
            : '';
          const lockSub = (safeOn && lk > 0)
            ? (cDef > 0
                ? '<div class="bank-lock-sub def">' + LOCK_ICON_SVG + '<span>کسری ' + maskAmt(fmt(cDef)) + '</span></div>'
                : '<div class="bank-lock-sub">' + LOCK_ICON_SVG + '<span>' + maskAmt(fmt(lk)) + '</span></div>')
            : '';
          const _cHex = getCardColorsMap()[a.name] || '';
          const _cCls = _cHex ? (isLightHexColor(_cHex) ? 'bank-dark-text' : 'bank-light-text') : cardThemeClass(a.name, a.cardNumber);
          const _cStyle = _cHex ? (' style="--card-bg:' + escapeHtml(_cHex) + ';"') : '';
          return '<div class="bank-card ' + _cCls + '"' + _cStyle + ' onclick="openBankCardSheet(\'' + idJs + '\')">' +
            bankWatermarkSvg(a.name, a.cardNumber) +
            '<div class="bank-card-top">' +
              '<div class="bank-id-row">' + bankBadgeSvg(a.name, a.cardNumber) + '<div class="bank-name">' + escapeHtml(a.name) + '</div>' +
                (a.type === 'باکس بلو' ? '<span class="bank-tag">باکس</span>' : '') + '</div>' +
            '</div>' +
            '<div class="bank-balance-wrap">' +
              '<div class="bank-balance' + (dispBal < 0 ? ' neg' : '') + '">' + maskAmt(fmtSigned(dispBal)) + ' <span class="bc-unit">تومان</span></div>' +
              lockSub +
            '</div>' +
            '<div class="bank-card-foot">' +
              (numTxt
                ? '<div class="bank-card-num-line"><span>' + numTxt + '</span>' +
                    '<button type="button" class="bank-copy-btn" aria-label="کپی شماره کارت" title="کپی شماره کامل کارت" onclick="event.stopPropagation(); copyText(\'' + digits + '\', \'شماره کارت کپی شد\')">' + V54_COPY_SVG + '</button>' +
                  '</div>'
                : '<span></span>') +
            '</div>' +
            (cardReorderMode
              ? '<div class="card-order-bar">' +
                  '<button type="button" class="card-order-btn" onclick="event.stopPropagation(); moveCardOrder(\'' + idJs + '\', -1)"' + (idx === 0 ? ' disabled' : '') + '>جلوتر</button>' +
                  '<button type="button" class="card-order-btn" onclick="event.stopPropagation(); moveCardOrder(\'' + idJs + '\', 1)"' + (idx === cards.length - 1 ? ' disabled' : '') + '>عقب‌تر</button>' +
                '</div>'
              : '') +
          '</div>';
        }).join('');
      cardsBox.classList.toggle('single', cards.length === 1);
      const dotsEl = document.getElementById('bankCardsDots');
      if (dotsEl) dotsEl.innerHTML = cards.length > 1
        ? cards.map((_, i) => '<span class="cdot' + (i === 0 ? ' active' : '') + '"></span>').join('')
        : '';
      cardsBox.scrollLeft = 0;

      const totalClientBal = state.clients.reduce((s, c) => s + c.balance, 0);
      const totalPending = state.clients.reduce((s, c) => s + c.pendingCount, 0);
      const overdueCount = state.workItems.filter(isWorkOverdue).length;

      const clientKpiLabel = totalClientBal < 0 ? ('بستانکاری ' + L('orgs')) : ('بدهی ' + L('orgs'));
      const clientKpiColor = totalClientBal > 0 ? 'var(--success)' : (totalClientBal < 0 ? 'var(--warn)' : 'var(--text)');
      const owedTotal = state.clients.filter(c => c.balance > 0).reduce((s, c) => s + c.balance, 0);
      const pendingW = state.workItems.filter(isWorkOpen).length;
      const projEl = document.getElementById('homeProjectKpis');
      if (projEl) {
        if (owedTotal > 0 || pendingW > 0) {
          projEl.innerHTML =
            '<button type="button" class="home-client-bar" onclick="switchView(\'clients\')">' +
              '<div>' +
                '<div style="font-size:11px;color:var(--muted);margin-bottom:2px;">وضعیت ' + L('orgs') + '</div>' +
                '<div style="font-size:13.5px;font-weight:700;">' +
                  (owedTotal > 0 ? ('طلب: <span style="color:var(--success);">' + maskAmt(fmt(owedTotal)) + ' ت</span>') : ('همه ' + L('orgs') + ' تسویه')) +
                  (pendingW > 0 ? ('<span style="color:var(--muted);font-weight:500;">، ' + toFa(pendingW) + ' کار در جریان</span>') : '') +
                '</div>' +
              '</div>' +
              '<span class="home-client-cta" style="color:var(--primary);font-size:12px;font-weight:700;">مشاهده</span>' +
            '</button>';
        } else {
          projEl.innerHTML = '';
        }
      }

      const recentBox = document.getElementById('homeRecentTx');
      const recent4 = state.transactions.slice(0, 3);
      recentBox.innerHTML = recent4.length
        ? renderGroupedTxHtml(recent4, false)
        : emptyStateHtml('tx', 'هنوز تراکنشی ثبت نشده؛ دکمه + را بزن یا نگه دار و بگو چی خرج کردی.', 'ثبت اولین تراکنش', 'openQuickMenu()');
    }

    
    const CLIENT_ORDER_KEY = 'cutkif_client_order_v47';
    let clientReorderMode = false;
    function getSavedClientOrder() {
      try { const a = JSON.parse(localStorage.getItem(CLIENT_ORDER_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
    }
    function saveClientOrder(ids) {
      try { localStorage.setItem(CLIENT_ORDER_KEY, JSON.stringify(ids)); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
    }
    // پیش‌فرض: هر کس بدهی بیشتری دارد بالاتر. اگر کاربر با نگه‌داشتن و کشیدن چیده باشد، همان چیدمان (برای همه کارفرماها) اعمال می‌شود
    function getOrderedClients(list) {
      const order = getSavedClientOrder();
      const byDebt = (a, b) => {
        const diff = (Number(b.balance) || 0) - (Number(a.balance) || 0);
        if (diff !== 0) return diff;
        return String(a.name || '').localeCompare(String(b.name || ''), 'fa');
      };
      const all = (list || []).slice();
      if (!order.length) {
        const sorted = all.sort(byDebt);
        return sorted.filter(c => (Number(c.balance) || 0) !== 0).concat(sorted.filter(c => !(Number(c.balance) || 0)));
      }
      const idxMap = {};
      order.forEach((id, i) => { idxMap[id] = i; });
      const known = all.filter(c => c.id in idxMap).sort((a, b) => idxMap[a.id] - idxMap[b.id]);
      // کارفرمای جدید (در چیدمان نیست): بدهکارها بالای لیست، بقیه پایین
      const fresh = all.filter(c => !(c.id in idxMap)).sort(byDebt);
      return fresh.filter(c => (Number(c.balance) || 0) > 0).concat(known, fresh.filter(c => (Number(c.balance) || 0) <= 0));
    }
    function resetClientOrderToDebt() {
      saveClientOrder([]);
      renderClients();
      showToast('کارفرماها بر اساس بیشترین بدهی مرتب شدند');
    }
    function setupClientLongPressDrag() {
      const box = document.getElementById('clientsSubCards');
      if (!box || box.dataset.dragBound === '1') return;
      box.dataset.dragBound = '1';
      let timer = null, dragEl = null, startY = 0, startX = 0, movedOrder = false;

      function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }
      function endDrag(commit) {
        clearTimer();
        if (!dragEl) return;
        dragEl.classList.remove('client-card-drag-active');
        dragEl = null;
        window._clientSuppressClickUntil = Date.now() + 500;
        if (commit && movedOrder) {
          const ids = Array.from(box.querySelectorAll('[data-act="openClient"][data-draggable="1"]')).map(el => el.dataset.id).filter(Boolean);
          if (ids.length) {
            saveClientOrder(ids);
            renderClients();
            showToast('چیدمان کارفرماها ذخیره شد');
          }
        }
        movedOrder = false;
      }
      function moveAtY(clientY) {
        if (!dragEl) return;
        const cards = Array.from(box.querySelectorAll('[data-act="openClient"][data-draggable="1"]'));
        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          if (c === dragEl) continue;
          const r = c.getBoundingClientRect();
          const mid = r.top + r.height / 2;
          if (clientY < mid && c.compareDocumentPosition(dragEl) & Node.DOCUMENT_POSITION_FOLLOWING) {
            box.insertBefore(dragEl, c);
            movedOrder = true;
            break;
          } else if (clientY > mid && c.compareDocumentPosition(dragEl) & Node.DOCUMENT_POSITION_PRECEDING) {
            box.insertBefore(dragEl, c.nextSibling);
            movedOrder = true;
            break;
          }
        }
      }

      box.addEventListener('contextmenu', function(e) {
        if (e.target.closest('[data-act="openClient"]')) e.preventDefault();
      });
      box.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) return;
        const card = e.target.closest('[data-act="openClient"]');
        if (!card || e.target.closest('button')) return;
        if (card.dataset.draggable !== '1') return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        movedOrder = false;
        clearTimer();
        timer = setTimeout(function() {
          dragEl = card;
          dragEl.classList.add('client-card-drag-active');
          window._clientSuppressClickUntil = Date.now() + 1000;
          if (navigator.vibrate) { try { navigator.vibrate(25); } catch (_) {} }
        }, 350);
      }, { passive: true });

      box.addEventListener('touchmove', function(e) {
        if (!e.touches.length) return;
        const t = e.touches[0];
        if (!dragEl) {
          if (Math.abs(t.clientY - startY) > 10 || Math.abs(t.clientX - startX) > 10) clearTimer();
          return;
        }
        e.preventDefault();
        moveAtY(t.clientY);
      }, { passive: false });

      box.addEventListener('touchend', function() { endDrag(true); }, { passive: true });
      box.addEventListener('touchcancel', function() { endDrag(false); }, { passive: true });

      box.addEventListener('mousedown', function(e) {
        if (e.button !== 0) return;
        const card = e.target.closest('[data-act="openClient"]');
        if (!card || e.target.closest('button')) return;
        if (card.dataset.draggable !== '1') return;
        startX = e.clientX; startY = e.clientY; movedOrder = false;
        clearTimer();
        timer = setTimeout(function() {
          dragEl = card;
          dragEl.classList.add('client-card-drag-active');
          window._clientSuppressClickUntil = Date.now() + 1000;
        }, 350);
      });
      window.addEventListener('mousemove', function(e) {
        if (!dragEl) {
          if (timer && (Math.abs(e.clientY - startY) > 10 || Math.abs(e.clientX - startX) > 10)) clearTimer();
          return;
        }
        e.preventDefault();
        moveAtY(e.clientY);
      });
      window.addEventListener('mouseup', function() { endDrag(true); });
    }
    function toggleClientReorderMode() {
      clientReorderMode = !clientReorderMode;
      const btn = document.getElementById('btnClientOrderToggle');
      if (btn) btn.textContent = clientReorderMode ? 'اتمام چیدمان ' : 'چیدمان';
      renderClients();
    }
    function moveClientOrder(id, delta) {
      const ids = getOrderedClients(state.clients).map(c => c.id);
      const idx = ids.indexOf(id);
      const next = idx + delta;
      if (idx < 0 || next < 0 || next >= ids.length) return;
      const tmp = ids[idx]; ids[idx] = ids[next]; ids[next] = tmp;
      saveClientOrder(ids);
      renderClients();
    }

    function renderClients() {
      const box = document.getElementById('clientsSubCards');
      if (!state.clients.length) { box.innerHTML = emptyStateHtml('user', 'هنوز ' + L('org') + 'ی ثبت نشده است.', '+ ' + L('org') + ' جدید', 'openClientModal()'); return; }
      const curM = monthKeyFromDate(todayJalali());
      setupClientLongPressDrag();
      const rstBtn = document.getElementById('btnClientDebtReset');
      const hasSavedOrder = getSavedClientOrder().length > 0;
      if (rstBtn) rstBtn.style.display = hasSavedOrder ? '' : 'none';
      const orderedClients = getOrderedClients(state.clients);
      box.innerHTML = orderedClients.map((c, cIdx) => {
        const bal = Number(c.balance) || 0;
        const settled = bal === 0;
        const badgeCls = bal > 0 ? 'badge-credit' : (bal < 0 ? 'badge-credit' : 'badge-even');
        const amtCol = bal > 0 ? 'var(--c-inc)' : (bal < 0 ? 'var(--c-lock)' : 'var(--c-zero)');
        const amtLbl = bal > 0 ? 'طلب تو' : (bal < 0 ? 'اعتبار نزد تو' : 'تسویه');
        const aging = agingBadgeHtml(computeClientAgingDays(c));
        const prof = (state.clientProfiles || {})[c.name] || {};
        const monthVids = state.workItems.filter(w => w.client === c.name && isWorkUnit(w) && !isWorkCanceled(w) && monthKeyFromDate(w.date) === curM).reduce((s, w) => s + (Number(w.qty) || 1), 0);
        const pkgHtml = prof.monthlyPackageQuota > 0
          ? '<span class="badge ' + (monthVids > prof.monthlyPackageQuota ? 'badge-warn' : 'badge-blue') + '">پکیج: ' + toFa(monthVids) + '/' + toFa(prof.monthlyPackageQuota) + '</span>'
          : '';
        const avCol = avatarColorFor(c.name);
        const initial = Array.from(String(c.name || '').trim())[0] || '؟';
        const idJs = escapeHtml(c.id).replace(/'/g, "\\'");
        const prevSettled = cIdx > 0 && !(Number(orderedClients[cIdx - 1].balance) || 0);
        const sep = (!hasSavedOrder && settled && !prevSettled && cIdx > 0) ? '<div class="clients-settled-sep">بدون طلب</div>' : '';
        return sep +
          '<div class="card clickable client-row' + (settled && !(c.pendingCount > 0) ? ' settled' : '') + '" data-act="openClient" data-id="' + escapeHtml(c.id) + '" data-draggable="1">' +
            '<div class="client-row-main">' +
              '<div class="client-av" style="background:' + v54Soft(avCol, 0.18) + ';color:' + avCol + ';">' + escapeHtml(initial) + '</div>' +
              '<div class="client-row-info">' +
                '<h3 class="client-row-name">' + escapeHtml(c.name) + '</h3>' +
                '<div class="client-row-sub">' +
                  (!settled ? ('<span class="badge ' + badgeCls + '">' + escapeHtml(c.status) + '</span>') : '') + pkgHtml + aging +
                  (c.pendingCount > 0 ? '<span class="client-row-meta">' + toFa(c.pendingCount) + ' کار در جریان</span>' : (settled ? '<span class="badge badge-even">تسویه</span>' : '')) +
                '</div>' +
              '</div>' +
              '<div class="client-row-amt"><strong style="color:' + amtCol + ';' + (settled ? 'font-size:11.5px;font-weight:600;' : '') + '">' + (settled ? 'بدون طلب' : maskAmt(fmt(bal))) + '</strong>' + (settled ? '' : '<span>تومان</span>') + '</div>' +
            '</div>' +
          (clientReorderMode ? (
            '<div class="client-order-bar" onclick="event.stopPropagation()">' +
              '<button type="button" class="mini-btn" ' + (cIdx <= 0 ? 'disabled style="opacity:0.35;"' : '') + ' onclick="event.stopPropagation(); moveClientOrder(\'' + idJs + '\', -1)">↑ بالا</button>' +
              '<button type="button" class="mini-btn" ' + (cIdx >= orderedClients.length - 1 ? 'disabled style="opacity:0.35;"' : '') + ' onclick="event.stopPropagation(); moveClientOrder(\'' + idJs + '\', 1)">↓ پایین</button>' +
            '</div>'
          ) : '') +
        '</div>';
      }).join('');
    }

    function numberToPersianWords(n) {
      const num = Math.floor(Math.abs(Number(n) || 0));
      if (!num) return '';
      if (num > 999999999999) return '';
      const ones = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];
      const teens = ['ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
      const tens = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
      const hundreds = ['', 'صد', 'دویست', 'سیصد', 'چهارصد', 'پانصد', 'ششصد', 'هفتصد', 'هشتصد', 'نهصد'];
      const scales = ['', 'هزار', 'میلیون', 'میلیارد'];
      function chunkToWords(c) {
        const parts = [];
        const h = Math.floor(c / 100);
        const rem = c % 100;
        if (h) parts.push(hundreds[h]);
        if (rem >= 10 && rem < 20) parts.push(teens[rem - 10]);
        else {
          const t = Math.floor(rem / 10);
          const o = rem % 10;
          if (t) parts.push(tens[t]);
          if (o) parts.push(ones[o]);
        }
        return parts.join(' و ');
      }
      const groups = [];
      let x = num, scaleIdx = 0;
      while (x > 0) {
        const c = x % 1000;
        if (c > 0) {
          const w = chunkToWords(c);
          groups.unshift(scales[scaleIdx] ? (w + ' ' + scales[scaleIdx]) : w);
        }
        x = Math.floor(x / 1000);
        scaleIdx++;
      }
      return groups.join(' و ') + ' تومان';
    }
    function updateTxAmountWords() {
      const outEl = document.getElementById('txAmountWords');
      const inp = document.getElementById('txAmount');
      if (!outEl || !inp) return;
      const val = parseNum(inp.value);
      outEl.textContent = val > 0 ? numberToPersianWords(val) : '';
    }
    function formatWorkDueHuman(dueDate) {
      const dd = normalizeDateStr(dueDate || '');
      if (!dd) return '';
      const diff = daysUntilJalali(dd);
      if (diff === 0) return { text: 'امروز', cls: 'today' };
      if (diff === 1) return { text: 'فردا', cls: 'soon' };
      if (diff < 0) return { text: toFa(Math.abs(diff)) + ' روز عقب', cls: 'late' };
      if (diff <= 7) return { text: toFa(diff) + ' روز دیگر', cls: 'soon' };
      const p = parseJalaliParts(dd);
      return { text: p ? (toFa(p[2]) + ' ' + (JALALI_MONTHS[p[1] - 1] || '')) : toFa(dd), cls: 'normal' };
    }
    function closeAllRowMoreMenus() {
      document.querySelectorAll('.row-more-wrap.open').forEach(el => {
        el.classList.remove('open', 'open-up');
        const card = el.closest('.row-card, .fintech-item, .goal-card');
        if (card) card.classList.remove('menu-open');
      });
    }
    function toggleRowMoreMenu(btn, e) {
      if (e) { e.stopPropagation(); e.preventDefault(); }
      const wrap = btn && btn.closest('.row-more-wrap');
      if (!wrap) return;
      const wasOpen = wrap.classList.contains('open');
      closeAllRowMoreMenus();
      if (!wasOpen) {
        const rect = btn.getBoundingClientRect();
        if (rect && rect.bottom + 175 > window.innerHeight) wrap.classList.add('open-up');
        wrap.classList.add('open');
        const card = wrap.closest('.row-card, .fintech-item, .goal-card');
        if (card) card.classList.add('menu-open');
      }
    }
    document.addEventListener('click', () => {
      closeAllRowMoreMenus();
    });

    function renderWorkCardHtml(i) {
      const isPend = isWorkOpen(i);
      const due = formatWorkDueHuman(i.dueDate);
      const idAttr = escapeHtml(i.id);
      const metaParts = [escapeHtml(i.client)];
      if (i.type && i.type !== 'ویدیو') metaParts.push(escapeHtml(i.type));
      if (!due && i.date) metaParts.push(toFa(escapeHtml(i.date)));
      const checkBtn = isPend
        ? '<button type="button" class="task-check-btn" title="ثبت تحویل" aria-label="تحویل شد" data-act="deliverWork" data-id="' + idAttr + '"><span class="task-check-circle"></span></button>'
        : '<span class="task-check-done" title="تحویل‌شده" aria-label="تحویل‌شده"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
      return (
        '<div class="row-card task-row-clean' + (isPend ? '' : ' is-done') + '">' +
          '<div class="task-row-inner">' +
            checkBtn +
            '<div class="task-row-body" data-act="editWork" data-id="' + idAttr + '" role="button" tabindex="0">' +
              '<div class="task-row-line1">' +
                '<p class="row-title">' + escapeHtml(i.title) + '</p>' +
                (due ? '<span class="due-pill ' + due.cls + '">' + escapeHtml(due.text) + '</span>' : '') +
              '</div>' +
              '<div class="row-sub">' + metaParts.join(' · ') + (isPend ? '' : ' · تحویل‌شده') + '</div>' +
            '</div>' +
            '<div class="task-row-end">' +
              '<strong class="task-row-amt">' + maskAmt(fmt(i.amount)) + ' <small>ت</small></strong>' +
              '<div class="row-more-wrap">' +
                '<button type="button" class="row-more-btn" aria-label="گزینه‌های بیشتر" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                '<div class="row-more-menu">' +
                  (isPend ? '<button type="button" class="row-more-item" data-act="deliverWork" data-id="' + idAttr + '">تحویل شد</button>' : '') +
                  '<button type="button" class="row-more-item" data-act="editWork" data-id="' + idAttr + '">ویرایش</button>' +
                  '<button type="button" class="row-more-item danger" data-act="delWork" data-id="' + idAttr + '">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    function resetWorkPage() { workLimit = PAGE_SIZE; }
    function loadMoreWorks() { workLimit += PAGE_SIZE; renderWorks(); }

    function renderWorks() {
      renderTasksTodayFocus();
      if (typeof renderOvertimeSummaryCard === 'function') renderOvertimeSummaryCard();
      const q = normFa(document.getElementById('searchWorks').value);
      const fClient = document.getElementById('filterWorkClient').value;
      const fMode = document.getElementById('filterWorkMode').value;
      const sortMode = document.getElementById('sortWorkMode').value;
      const _archSet = getArchivedWorkSet();
      let list = state.workItems.slice();
      if (fMode === 'archived') {
        list = list.filter(i => _archSet.has(i.id));
      } else {
        list = list.filter(i => !_archSet.has(i.id));
      }
      if (fClient) list = list.filter(i => i.client === fClient);
      if (fMode === 'pending') list = list.filter(isWorkOpen);
      else if (fMode === 'overdue') list = list.filter(isWorkOverdue);
      else if (fMode === 'delivered') list = list.filter(isWorkDone);
      if (q) list = list.filter(i => normFa(i.title + ' ' + i.client + ' ' + i.type + ' ' + i.notes).includes(q));
      if (sortMode === 'deadline') {
        if (fMode === 'delivered' || fMode === 'archived') {
          list.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
        } else {
          // v63.2: در مرتب‌سازی «نزدیک‌ترین مهلت تحویل»، کارهای تحویل/انجام‌شده نمایش داده نمی‌شوند
          list = list.filter(isWorkOpen);
          list.sort((a, b) => (jalaliToApproxDays(a.dueDate) || 9999999) - (jalaliToApproxDays(b.dueDate) || 9999999));
        }
      }

      const nWorkFilters = renderWorkFilterChips(fClient, fMode, sortMode);
      const box = document.getElementById('worksList');
      const moreBtn = document.getElementById('worksMoreBtn');
      if (!list.length) {
        box.innerHTML = (q || nWorkFilters)
          ? emptyStateHtml('search', 'موردی پیدا نشد.', 'پاک کردن جستجو و فیلترها', 'clearAllWorkFilters(true)')
          : emptyStateHtml('task', L('item') + ' تحویل‌نشده‌ای نداری.', '+ ثبت ' + L('item') + ' جدید', "openActionForm('work')");
        moreBtn.style.display = 'none';
        return;
      }
      box.innerHTML = list.slice(0, workLimit).map(renderWorkCardHtml).join('');
      moreBtn.style.display = list.length > workLimit ? 'block' : 'none';
    }

    function setTxFilterType(val) {
      activeTxFilterType = val;
      document.querySelectorAll('#txTypeChips .fchip').forEach(c => c.classList.toggle('active', c.dataset.val === val));
      resetTxPage(); renderWallet();
    }
    function resetTxPage() { txLimit = PAGE_SIZE; }
    function loadMoreTx() { txLimit += PAGE_SIZE; renderWallet(); }

    function buildDeltaPill(curr, prev, invertGood) {
      if (!prev || prev === 0) return '';
      const pct = Math.round(((curr - prev) / Math.abs(prev)) * 100);
      if (pct === 0) return '';
      const isUp = pct > 0, isGood = invertGood ? !isUp : isUp;
      return '<div class="delta-pill ' + (isGood ? 'delta-up' : 'delta-down') + '">' + (isUp ? '▲ ' : '▼ ') + toFa(Math.abs(pct)) + '٪ نسبت به ماه قبل</div>';
    }

    function renderWallet() {
      const q = normFa(document.getElementById('searchTx').value);
      const fMonth = document.getElementById('filterTxMonth').value;
      const fAcc = document.getElementById('filterTxAccount').value;

      let scope = state.transactions.slice();
      if (fMonth) scope = scope.filter(t => monthKeyFromDate(t.date) === fMonth);
      if (fAcc) scope = scope.filter(t => t.fromAccount === fAcc || t.toAccount === fAcc);

      const netCats = computeNetExpensesByCat(scope);
      const byCat = netCats.byCat;
      const workInc = scope.filter(t => t.type === 'درآمد' && (t.category === 'درآمد پروژه' || t.client)).reduce((s, t) => s + t.amount - incomeLiabilityOf(t), 0);
      const workExp = byCat['تجهیزات و کار'] || 0;
      const billExp = byCat['قسط و قبض'] || 0;
      const totInc = realIncomeOf(scope);
      const dailyExp = Math.max(0, netCats.total - workExp - billExp);
      const netAllExp = netCats.total;
      const netSave = totInc - netAllExp;

      document.getElementById('walletProfitKpis').innerHTML =
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'work\')"><div class="kpi-label">هزینه کاری</div><div class="kpi-val" style="color:var(--danger)">' + maskAmt(fmt(workExp)) + '</div></div>' +
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'bills\')"><div class="kpi-label">قسط و اشتراک</div><div class="kpi-val" style="color:var(--warn)">' + maskAmt(fmt(billExp)) + '</div></div>' +
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'daily\')"><div class="kpi-label">خرج روزمره</div><div class="kpi-val" style="color:var(--danger)">' + maskAmt(fmt(dailyExp)) + '</div></div>';

      document.getElementById('walletPersonalKpis').innerHTML =
        '<div class="kpi-card kpi-tap" onclick="setTxFilterBucket(\'income\')"><div class="kpi-label">کل درآمد</div><div class="kpi-val" style="color:var(--success)">' + maskAmt(fmt(totInc)) + ' <span style="font-size:10px;">تومان</span></div></div>' +
        '<div class="kpi-card"><div class="kpi-label">خالص پس‌انداز (درآمد − خرج)</div><div class="kpi-val" style="color:' + (netSave >= 0 ? 'var(--success)' : 'var(--danger)') + '">' + maskAmt(fmtSigned(netSave)) + ' <span style="font-size:10px;">تومان</span></div></div>';

      const catCard = document.getElementById('catBreakdownCard');
      const expEntries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
      if (expEntries.length && netCats.total > 0) {
        const expTot = netCats.total;
        const extraCols = ['#94A3B8', '#84CC16', '#06B6D4', '#E11D48', '#64748B', '#D946EF'];
        let extraIdx = 0;
        const usedCols = {};
        const colOf = {};
        expEntries.forEach(([cat]) => {
          let cc = V54_CAT_COLORS[catKeyFor(cat, 'exp')] || V54_CAT_COLORS.other;
          if (usedCols[cc]) cc = extraCols[(extraIdx++) % extraCols.length];
          usedCols[cc] = true;
          colOf[cat] = cc;
        });
        let accPct = 0;
        const rings = expEntries.map(([cat, amt]) => {
          const p = (amt / expTot) * 100;
          const seg = '<circle cx="21" cy="21" r="15.915" fill="none" stroke="' + colOf[cat] + '" stroke-width="3.6" stroke-dasharray="' + p.toFixed(2) + ' ' + (100 - p).toFixed(2) + '" stroke-dashoffset="' + (-accPct).toFixed(2) + '"/>';
          accPct += p;
          return seg;
        }).join('');
        const donutBox = document.getElementById('catDonutBox');
        if (donutBox) donutBox.innerHTML =
          '<div class="cat-donut-wrap">' +
            '<div class="cat-donut"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.915" fill="none" style="stroke:var(--surface-3);" stroke-width="3.6"/>' + rings + '</svg>' +
              '<div class="cat-donut-center"><b>' + maskAmt(fmtCompact(expTot)) + '</b><span>کل خرج</span></div></div>' +
            '<div class="cat-legend">' + expEntries.slice(0, 5).map(([cat, amt]) =>
              '<div class="cat-legend-row" onclick="setTxFilterCategory(\'' + escJsAttr(cat) + '\')"><span class="cl-dot" style="background:' + colOf[cat] + ';"></span><span class="cl-name">' + escapeHtml(cat) + '</span><span class="cl-pct">' + toFa(Math.round((amt / expTot) * 100)) + '٪</span></div>'
            ).join('') + '</div>' +
          '</div>';
        const perLbl = document.getElementById('catPeriodLbl');
        if (perLbl) perLbl.textContent = fMonth ? ('(' + formatMonthLabel(fMonth) + ')') : '(همه ماه‌ها)';
        document.getElementById('catBreakdownBars').innerHTML = expEntries.map(([cat, amt]) => {
          const pct = expTot > 0 ? Math.round((amt / expTot) * 100) : 0;
          return '<div class="bar-row" style="cursor:pointer;" onclick="setTxFilterCategory(\'' + escJsAttr(cat) + '\')"><div class="bar-top"><span>' + escapeHtml(cat) + '</span><span>' + maskAmt(fmt(amt)) + ' (' + toFa(pct) + '٪)</span></div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:' + colOf[cat] + ';"></div></div></div>';
        }).join('');
        catCard.style.display = 'block';
      } else catCard.style.display = 'none';
      renderWalletSmartCompare(fMonth);

      let list = scope;
      if (activeTxFilterType === 'درآمد') list = list.filter(isRealIncomeTx);
      else if (activeTxFilterType === 'غیردرآمدی') list = list.filter(t => t.type === 'درآمد' && !isRealIncomeTx(t));
      else if (activeTxFilterType) list = list.filter(t => t.type === activeTxFilterType);
      if (filterTxCategory) list = list.filter(t => t.category === filterTxCategory);
      if (filterTxBucket === 'work') list = list.filter(t => t.type === 'هزینه' && t.category === 'تجهیزات و کار');
      else if (filterTxBucket === 'bills') list = list.filter(t => t.type === 'هزینه' && t.category === 'قسط و قبض');
      else if (filterTxBucket === 'daily') list = list.filter(t => t.type === 'هزینه' && t.category !== 'تجهیزات و کار' && t.category !== 'قسط و قبض' && t.category !== 'قرض و دنگ' && t.category !== 'سهم مجموعه');
      else if (filterTxBucket === 'income') list = list.filter(isRealIncomeTx);
      renderWalletCardFilterBanner(fAcc);
      const cfBar = document.getElementById('activeCatFilterBar');
      if (cfBar) { cfBar.style.display = 'none'; cfBar.innerHTML = ''; }
      const nTxFilters = renderTxFilterChips(fMonth, fAcc);
      if (q) list = list.filter(t => normFa(t.category + ' ' + t.notes + ' ' + t.fromAccount + ' ' + t.toAccount + ' ' + t.client).includes(q));
      const sumStrip = document.getElementById('walletFilteredSummary');
      if (sumStrip) {
        const netFilt = computeNetExpensesByCat(list);
        const rawInc = realIncomeOf(list);
        const rawSum = list.reduce((a, t) => a + (Number(t.amount) || 0), 0);
        const dispSum = (filterTxBucket === 'income' || activeTxFilterType === 'درآمد') ? rawInc
          : ((activeTxFilterType === 'غیردرآمدی' || activeTxFilterType === 'انتقال') ? rawSum : (netFilt.total || rawInc));
        sumStrip.innerHTML = '<span>' + toFa(list.length) + ' تراکنش</span>' +
          ((activeTxFilterType || filterTxCategory || filterTxBucket || q) ? ('<span style="font-weight:700;color:var(--text);">جمع خالص: ' + maskAmt(fmt(dispSum)) + ' ت</span>') : '');
      }

      const box = document.getElementById('transactionsList');
      const moreBtn = document.getElementById('txMoreBtn');
      if (!list.length) {
        box.innerHTML = (q || nTxFilters)
          ? emptyStateHtml('search', 'تراکنشی در این فیلتر ثبت نشده است.', 'پاک کردن جستجو و فیلترها', 'clearAllTxFilters(true)')
          : emptyStateHtml('tx', 'هنوز تراکنشی ثبت نشده است.', 'ثبت تراکنش', 'openQuickMenu()');
        moreBtn.style.display = 'none';
        return;
      }
      const dNum = d => jalaliToApproxDays(d) || -1;
      list = list.slice().sort((x, y) => dNum(y.date) - dNum(x.date));
      box.innerHTML = renderGroupedTxHtml(list.slice(0, txLimit), true);
      moreBtn.style.display = list.length > txLimit ? 'block' : 'none';
    }

    // ==================== تعرفه‌ها و هزینه‌های ثابت ====================
    function renderPresetBars() {
      const makeHtml = id => (state.presets || []).map(p =>
        '<button type="button" class="preset-pill" onclick="setMoneyInput(\'' + id + '\',' + p.amount + ')">' +
          escapeHtml(p.label) + ' (' + fmt(p.amount) + ')' +
        '</button>'
      ).join('');
      document.getElementById('wPresetsBar').innerHTML = makeHtml('wAmount');
      document.getElementById('bPresetsBar').innerHTML = makeHtml('bVidPrice');
    }

    function renderPresetsManage() {
      const box = document.getElementById('presetsManageList');
      const list = state.presets || [];
      box.innerHTML = list.length ? list.map((p, i) => (
        '<div class="row-card" style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;">' +
          '<div><strong>' + escapeHtml(p.label) + '</strong><div class="row-sub">' + maskAmt(fmt(p.amount) + ' تومان') + '</div></div>' +
          '<div style="display:flex;gap:5px;">' +
            '<button class="mini-btn" onclick="editPreset(' + i + ')">ویرایش</button>' +
            '<button class="mini-btn del" onclick="removePreset(' + i + ')">حذف</button>' +
          '</div>' +
        '</div>'
      )).join('') : '<div class="empty-state">تعرفه‌ای ثبت نشده است.</div>';
    }

    function editPreset(idx) {
      const p = (state.presets || [])[idx];
      if (!p) return;
      document.getElementById('prEditIdx').value = String(idx);
      document.getElementById('prLabel').value = p.label;
      setMoneyInput('prAmount', p.amount);
      document.getElementById('prSubmitBtn').textContent = 'ذخیره ویرایش تعرفه';
    }

    function handleSavePreset(e) {
      e.preventDefault();
      const idxStr = document.getElementById('prEditIdx').value;
      const label = normFa(document.getElementById('prLabel').value);
      const amount = parseNum(document.getElementById('prAmount').value);
      if (!label || amount <= 0) return showToast('عنوان و مبلغ معتبر وارد کن');
      const updated = (state.presets || []).slice();
      if (idxStr !== '') updated[Number(idxStr)] = { ...updated[Number(idxStr)], label, amount };
      else updated.push({ id: genId('pr'), label, amount, type: 'ویدیو' });
      document.getElementById('prEditIdx').value = '';
      document.getElementById('prLabel').value = '';
      document.getElementById('prAmount').value = '';
      document.getElementById('prSubmitBtn').textContent = 'افزودن تعرفه';
      enqueueOp('savePresets', { presets: updated }, 'تعرفه‌ها ذخیره شد');
    }

    function removePreset(idx) {
      const updated = (state.presets || []).filter((_, i) => i !== idx);
      enqueueOp('savePresets', { presets: updated }, 'تعرفه حذف شد');
    }

    function renderFixedBillsManage() {
      const box = document.getElementById('fixedBillsList');
      const list = state.fixedBills || [];
      document.getElementById('applyAllBillsBtn').style.display = list.length ? 'block' : 'none';
      box.innerHTML = list.length ? list.map((b, i) => (
        '<div class="row-card" style="padding:9px 11px;">' +
          '<div class="row-top">' +
            '<div><strong>' + escapeHtml(b.label) + '</strong><div class="row-sub">' + escapeHtml(b.category) + '، ' + escapeHtml(b.fromAccount) + '</div></div>' +
            '<strong>' + maskAmt(fmt(b.amount) + ' تومان') + '</strong>' +
          '</div>' +
          '<div class="row-foot" style="justify-content:flex-end;">' +
            '<button class="btn btn-primary btn-sm" style="flex:0 0 auto;" onclick="applySingleFixedBill(' + i + ')">ثبت برای امروز</button>' +
            '<button class="mini-btn" onclick="editFixedBill(' + i + ')">ویرایش</button>' +
            '<button class="mini-btn del" onclick="removeFixedBill(' + i + ')">حذف</button>' +
          '</div>' +
        '</div>'
      )).join('') : '<div class="empty-state">هنوز هزینه ثابت ماهانه‌ای تعریف نکردی.</div>';
    }

    function editFixedBill(idx) {
      const b = (state.fixedBills || [])[idx];
      if (!b) return;
      document.getElementById('fbEditIdx').value = String(idx);
      document.getElementById('fbLabel').value = b.label;
      setMoneyInput('fbAmount', b.amount);
      document.getElementById('fbCat').value = b.category;
      document.getElementById('fbAccount').value = b.fromAccount;
      document.getElementById('fbSubmitBtn').textContent = 'ذخیره ویرایش هزینه ثابت';
    }

    function handleSaveFixedBill(e) {
      e.preventDefault();
      const idxStr = document.getElementById('fbEditIdx').value;
      const label = normFa(document.getElementById('fbLabel').value);
      const amount = parseNum(document.getElementById('fbAmount').value);
      const category = document.getElementById('fbCat').value;
      const fromAccount = document.getElementById('fbAccount').value;
      if (!label || amount <= 0 || !fromAccount) return showToast('اطلاعات هزینه ثابت را کامل کن');
      const updated = (state.fixedBills || []).slice();
      if (idxStr !== '') updated[Number(idxStr)] = { ...updated[Number(idxStr)], label, amount, category, fromAccount };
      else updated.push({ id: genId('fb'), label, amount, category, fromAccount });
      document.getElementById('fbEditIdx').value = '';
      document.getElementById('fbLabel').value = '';
      document.getElementById('fbAmount').value = '';
      document.getElementById('fbSubmitBtn').textContent = '+ افزودن هزینه ثابت';
      enqueueOp('saveFixedBills', { bills: updated }, 'هزینه‌های ثابت ذخیره شد');
    }

    function removeFixedBill(idx) {
      const updated = (state.fixedBills || []).filter((_, i) => i !== idx);
      enqueueOp('saveFixedBills', { bills: updated }, 'حذف شد');
    }

    function applySingleFixedBill(idx) { const b = (state.fixedBills || [])[idx]; if (b) applyBills([b], '«' + b.label + '» ثبت شد'); }
    function applyAllFixedBills() { const l = state.fixedBills || []; if (l.length) applyBills(l, 'همه هزینه‌های ثابت ثبت شدند'); }

    function applyBills(bills, msg) {
      const d = todayJalali();
      const prepared = bills.map(b => ({ ...b, txId: genId('tx') }));
      closeSheet('settingsSheet');
      enqueueOp('applyFixedBillsBatch', { date: d, bills: prepared }, msg);
    }

    // ==================== CRUD فرم‌ها (همه مبتنی بر UUID) ====================
    function setWorkType(val) {
      document.getElementById('wType').value = val;
      document.querySelectorAll('#wTypePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      document.getElementById('wTitleLbl').textContent = val === 'ویدیو' ? 'عنوان ویدیو' : (val === 'روز ضبط' ? 'شرح روز ضبط' : 'لیست تجهیزات');
      if (!document.getElementById('wEditId').value) setWorkStatus(val === 'ویدیو' ? 'ضبط شده' : 'انجام شده');
    }
    function setWorkStatus(val) {
      document.getElementById('wStatus').value = val;
      document.querySelectorAll('#wStatusPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
    }
    let __txCatManualLock = false;
    function setTxType(val, selectedCat) {
      __txCatManualLock = !!selectedCat;
      document.getElementById('txType').value = val;
      const _txSeg = document.getElementById('txTypePills');
      if (_txSeg) {
        _txSeg.setAttribute('data-mode', val === 'درآمد' ? 'income' : 'expense');
        _txSeg.querySelectorAll('.seg-btn, .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
        requestAnimationFrame(() => syncSegmentedGlass(_txSeg, true));
      }
      document.getElementById('txAccLbl').textContent = val === 'هزینه' ? 'برداشت از کارت' : 'واریز به کارت';
      const sb = document.getElementById('txSubmitBtn');
      if (sb && !document.getElementById('txEditId').value) sb.textContent = val === 'هزینه' ? 'ثبت خرج' : 'ثبت درآمد';
      const cw = document.getElementById('txClientWrap');
      if (cw) cw.style.display = (val === 'هزینه' && !document.body.classList.contains('model-finance') && (state.clients || []).length > 0) ? '' : 'none';
      const exWrap = document.getElementById('txExcludeIncomeWrap');
      if (exWrap) exWrap.style.display = (val === 'درآمد') ? '' : 'none';
      const exChk = document.getElementById('txExcludeIncome');
      if (exChk) exChk.checked = (val === 'درآمد' && isGiftNonIncomeCat(selectedCat));
      const cats = (val === 'هزینه' ? getExpenseCats() : getIncomeCats()).slice();
      setTimeout(() => { if (typeof updateSalaryOvertimeHint === 'function') updateSalaryOvertimeHint(); }, 0);
      if (selectedCat && !cats.includes(selectedCat)) cats.push(selectedCat);
      const act = selectedCat && cats.includes(selectedCat) ? selectedCat : cats[0];
      document.getElementById('txCategory').value = act;
      document.getElementById('txCatPills').innerHTML = cats.map(c =>
        '<button type="button" class="pill' + (c === act ? ' active' : '') + '" data-val="' + escapeHtml(c) + '" onclick="setTxCat(\'' + escJsAttr(c) + '\', true)">' + escapeHtml(c) + '</button>'
      ).join('') + '<button type="button" class="pill pill-add-cat" onclick="promptAddCustomCat()">+ جدید</button>';
      renderFreqChips('txFreqChips', 'tx');
    }
    function setTxCat(val, isManual) {
      if (isManual) __txCatManualLock = true;
      document.getElementById('txCategory').value = val;
      document.querySelectorAll('#txCatPills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === val));
      const exChk = document.getElementById('txExcludeIncome');
      if (exChk && document.getElementById('txType').value === 'درآمد') {
        if (isGiftNonIncomeCat(val)) exChk.checked = true;
        else if (isManual) exChk.checked = false;
      }
    }
    function promptAddCustomCat() {
      openJibInputSheet({
        title: 'دسته‌بندی جدید',
        placeholder: 'مثلاً: ورزش، اینترنت، هدیه',
        onConfirm: function(name) {
          const clean = normFa(name || '').trim();
          if (!clean || clean.length < 2) return;
          const t = document.getElementById('txType').value || 'هزینه';
          const cur = getCustomCats();
          const list = t === 'هزینه' ? cur.expense : cur.income;
          if (!list.includes(clean)) {
            list.push(clean);
            saveCustomCats(cur);
          }
          setTxType(t, clean);
          showToast('دسته «' + clean + '» اضافه و در شیت ذخیره شد');
        }
      });
    }
    function inferExpenseCategoryFromText(rawText) {
      const txt = normFa(rawText || '');
      if (!txt || txt.length < 2) return '';
      const learned = getLearnedCatMap();
      const lcat = window.JibEngine ? JibEngine.matchLearned(txt, learned) : '';
      if (lcat) return lcat;
      const cust = getCustomCats().expense;
      for (const c of cust) {
        if (c && txt.includes(normFa(c))) return c;
      }
      if (/(دارو|داروخانه|قرص|شربت|پزشک|دکتر|ویزیت|آزمایش|دندان|دندون|درمان|بیمارستان|نسخه|مکمل|ویتامین|آنتی‌بیوتیک|کلینیک|عینک|تست)/.test(txt)) return 'دارو و درمان';
      if (/(ناهار|شام|صبحانه|کافه|غذا|قهوه|چای|بستنی|خوراک|ساندویچ|پیتزا|برگر|همبرگر|رستوران|فست‌فود|فست فود|سوپرمارکت|میوه|تره‌بار|نان|نون|سنگک|بربری|لواش|تافتون|آب معدنی|شیرینی|کیک|کلوچه|خوراکی|تنقلات|آدامس|پاستیل|چیپس|پفک|بیسکویت|بیسکوییت|شکلات|نوشابه|دلستر|دوغ|آجیل|تخمه|مغز|خرید خونه|بقالی|نوشیدنی|آبمیوه|فلافل|کباب|جوجه|پاستا|لازانیا|سوخاری|اسپرسو|لاته|کاپوچینو|نسکافه|شیک|ماست|شیر|پنیر|تخم‌مرغ|گوشت|مرغ|برنج|روغن|اسنک|دسر|باقلوا|دونات|آبگوشت|آش|حلیم|ذرت|سمبوسه|پیراشکی|هات‌داگ|هات داگ|پفیلا|لواشک|آبنبات|ویفر|قنادی|نانوایی|سالاد|سوپ|دیزی|جگر)/.test(txt)) return 'خوراک';
      if (/(اسنپ|تپسی|بنزین|پمپ بنزین|تاکسی|مترو|اتوبوس|رفت‌وآمد|کرایه|پارکینگ|تعمیرگاه|کارواش|روغن|پنچر|بلیت|آژانس|موتور|پیک|عوارض)/.test(txt)) return 'رفت‌وآمد';
      if (/(قسط|وام|قبض|اینترنت|شارژ|اجاره|برق|گاز|قبض آب|بیمه|مالیات|تلفن|موبایل|بسته|شارژ ساختمان|ودیعه|رهن|سیم‌کارت)/.test(txt)) return 'قسط و قبض';
      if (/(تجهیزات|لنز|دوربین|میکروفون|نور|ادیت|هارد|باتری|مموری|کارت حافظه|سه پایه|کابل|پلاگین|اشتراک|فونت|استودیو|پروژه|تدوین|پرینتر|لپ‌تاپ|لپتاپ|مانیتور|کیبورد|موس|آداپتور|رم کامپیوتر|رم سیستم|هارد اکسترنال)/.test(txt)) return 'تجهیزات و کار';
      if (/(لباس|کفش|شلوار|تیشرت|تی‌شرت|پیرهن|کاپشن|عطر|ادکلن|آرایشگاه|اصلاح|باشگاه|ورزش|هدیه|کادو|کتاب|کیف|ساعت|گوشی|شخصی|لوازم بهداشتی|شامپو|مسواک)/.test(txt)) return 'خرید شخصی';
      return '';
    }
    function autoSelectCatFromNote(val) {
      if (__txCatManualLock) return;
      if (document.getElementById('txType').value !== 'هزینه') return;
      const guessed = inferExpenseCategoryFromText(val);
      if (guessed && getExpenseCats().includes(guessed)) {
        setTxCat(guessed, false);
      }
    }

    function submitBatchShoot(e) {
      e.preventDefault();
      const client = document.getElementById('bClient').value;
      const date = normalizeDateStr(document.getElementById('bDate').value, true);
      if (!client || !date) return showToast('کارفرما و تاریخ معتبر (YYYY/MM/DD) وارد کن');

      const hours = parseNum(document.getElementById('bHours').value);
      const shootFee = parseNum(document.getElementById('bShootFee').value);
      const gearDesc = document.getElementById('bGearDesc').value.trim();
      const gearFee = parseNum(document.getElementById('bGearFee').value);
      const gearCard = document.getElementById('bGearPaidSelf').checked ? document.getElementById('bGearCard').value : '';
      const vCount = Math.min(Math.max(Math.round(parseNum(document.getElementById('bVidCount').value)), 0), 30);
      const vPrefix = normFa(document.getElementById('bVidPrefix').value) || 'ریلز';
      const vPrice = parseNum(document.getElementById('bVidPrice').value);
      const dueDate = normalizeDateStr(document.getElementById('bDueDate').value, true);
      if (!dueDate && normFa(document.getElementById('bDueDate').value).trim()) return showToast('تاریخ تحویل معتبر نیست');
      const notes = document.getElementById('bNotes').value.trim();

      const items = [];
      if (shootFee > 0 || hours > 0) {
        items.push({ id: genId('wk'), type: 'روز ضبط', title: hours > 0 ? ('ضبط حضوری ' + toFa(hours) + ' ساعته') : 'ضبط حضوری', qty: hours || 1, status: 'انجام شده', amount: shootFee, notes: notes, dueDate: '' });
      }
      if (gearFee > 0) {
        items.push({ id: genId('wk'), type: 'اجاره تجهیزات', title: gearDesc || 'اجاره تجهیزات روز ضبط', qty: 1, status: 'انجام شده', amount: gearFee, notes: notes, dueDate: '', paidFromAccount: gearCard, linkedTxId: gearCard ? genId('tx') : '' });
      }
      const startSeq = getNextVideoSeqForClient(client, vPrefix);
      for (let i = 0; i < vCount; i++) {
        items.push({ id: genId('wk'), type: 'ویدیو', title: vPrefix + ' ' + (startSeq + i), qty: 1, status: 'ضبط شده', amount: vPrice, notes: notes, dueDate: dueDate });
      }
      if (!items.length) return showToast('حداقل یک مورد وارد کن');

      clearFormDraft('batch');
      closeSheet('batchSheet');
      enqueueOp('addShootDayBatch', { client, date, items }, 'روز ضبط و ' + toFa(vCount) + ' ویدیو ثبت شد');
    }

    function openEditWork(id) {
      const it = state.workItems.find(i => i.id === id);
      if (!it) return;
      populateDropdowns(true);
      document.getElementById('wEditId').value = it.id;
      document.getElementById('workSheetTitle').textContent = 'ویرایش کار / ویدیو';
      document.getElementById('wSubmitBtn').textContent = 'ذخیره تغییرات';
      document.getElementById('wClient').value = it.client;
      setWorkType(it.type);
      document.getElementById('wTitle').value = it.title;
      document.getElementById('wDate').value = it.date;
      document.getElementById('wQty').value = it.qty;
      setWorkStatus(it.status);
      setMoneyInput('wAmount', it.amount);
      document.getElementById('wDueDate').value = it.dueDate || '';
      document.getElementById('wNotes').value = it.notes || '';
      document.getElementById('wPaidSelfWrap').style.display = 'none';
      document.getElementById('wCardWrap').style.display = 'none';
      renderPresetBars();
      openSheet('workSheet');
    }

    function submitWork(e) {
      e.preventDefault();
      const editId = document.getElementById('wEditId').value;
      const date = normalizeDateStr(document.getElementById('wDate').value, true);
      if (!date) return showToast('فرمت تاریخ باید YYYY/MM/DD باشد');
      if (normFa(document.getElementById('wDueDate').value).trim() && !normalizeDateStr(document.getElementById('wDueDate').value, true)) return showToast('تاریخ تحویل معتبر نیست');
      const paidSelf = !editId && document.getElementById('wPaidSelf').checked;
      const payload = {
        id: editId || genId('wk'),
        client: document.getElementById('wClient').value,
        type: document.getElementById('wType').value,
        title: normFa(document.getElementById('wTitle').value),
        date: date,
        qty: parseNum(document.getElementById('wQty').value) || 1,
        status: document.getElementById('wStatus').value,
        amount: parseNum(document.getElementById('wAmount').value),
        dueDate: normalizeDateStr(document.getElementById('wDueDate').value, true),
        notes: document.getElementById('wNotes').value.trim(),
        paidFromAccount: paidSelf ? document.getElementById('wPaidCard').value : '',
        linkedTxId: paidSelf ? genId('tx') : ''
      };
      clearFormDraft('work');
      closeSheet('workSheet');
      enqueueOp(editId ? 'updateWorkItem' : 'addWorkItem', payload, editId ? 'تغییرات ذخیره شد' : 'ثبت شد');
    }

    function handleDeleteWork(id) {
      enqueueOp('deleteWorkItem', { id: id }, null, { label: 'کار حذف شد', delayMs: 5000 });
      // بعد از پایان مهلت «برگرداندن»، اگر کار واقعاً حذف شده بود، لینک یادآورها پاک شود
      setTimeout(() => { if (!state.workItems.some(w => w.id === id)) clearReminderWorkLinks([id]); }, 5600);
    }
    function clearReminderWorkLinks(ids) {
      const set = new Set(ids || []);
      if (!set.size) return;
      if (typeof pruneArchivedWorkIds === 'function') pruneArchivedWorkIds(ids);
      const rems = getReminders();
      let ch = false;
      rems.forEach(r => { if (r.linkedWorkId && set.has(r.linkedWorkId)) { r.linkedWorkId = ''; ch = true; } });
      if (ch) { saveReminders(rems); if (typeof renderReminders === 'function') renderReminders(); }
    }

    function openEditPayment(id) {
      const p = state.payments.find(x => x.id === id);
      if (!p) return;
      populateDropdowns(true);
      document.getElementById('pEditId').value = p.id;
      document.getElementById('paySheetTitle').textContent = 'ویرایش دریافتی کارفرما';
      document.getElementById('pSubmitBtn').textContent = 'ذخیره تغییرات';
      document.getElementById('pClient').value = p.client;
      document.getElementById('pToAccount').value = p.toAccount || '';
      setPaymentDepositMode(p.toAccount ? 'new' : 'existing');
      document.getElementById('pDate').value = p.date;
      document.getElementById('pMethod').value = p.method || 'کارت به کارت';
      setMoneyInput('pAmount', p.amount);
      document.getElementById('pNotes').value = p.notes || '';
      updateSettleBtn();
      openSheet('paymentSheet');
    }

    function setPaymentDepositMode(mode) {
      const m = mode === 'existing' ? 'existing' : 'new';
      const inp = document.getElementById('pDepositMode'); if (inp) inp.value = m;
      document.querySelectorAll('#pDepositModePills .pill').forEach(p => p.classList.toggle('active', p.dataset.val === m));
      const wrap = document.getElementById('pToAccountWrap'); if (wrap) wrap.style.display = m === 'new' ? '' : 'none';
      const hint = document.getElementById('pExistingHint'); if (hint) hint.style.display = m === 'existing' ? 'block' : 'none';
    }
    function submitPayment(e) {
      e.preventDefault();
      const editId = document.getElementById('pEditId').value;
      const date = normalizeDateStr(document.getElementById('pDate').value, true);
      const amount = parseNum(document.getElementById('pAmount').value);
      const clientName = document.getElementById('pClient').value;
      if (!clientName) return showToast('ابتدا یک کارفرما اضافه کن');
      if (!date || amount <= 0) return showToast('تاریخ و مبلغ معتبر وارد کن');
      const depMode = (document.getElementById('pDepositMode') || {}).value || 'new';
      const toAccount = depMode === 'existing' ? '' : document.getElementById('pToAccount').value;
      let notes = document.getElementById('pNotes').value.trim();
      if (depMode === 'existing' && !notes) notes = 'پیش‌پرداخت قبلی (لحاظ‌شده در موجودی کارت)';
      const payload = {
        id: editId || genId('py'),
        client: document.getElementById('pClient').value,
        toAccount: toAccount,
        linkedTxId: toAccount ? genId('tx') : '',
        date: date,
        method: document.getElementById('pMethod').value.trim(),
        amount: amount,
        notes: notes
      };
      closeSheet('paymentSheet');
      enqueueOp(editId ? 'updatePayment' : 'addPayment', payload, editId ? 'واریزی بروزرسانی شد' : (depMode === 'existing' ? 'پیش‌پرداخت قبلی در حساب کارفرما ثبت شد' : 'دریافتی ثبت شد'));
    }

    function handleDeletePayment(id) {
      enqueueOp('deletePayment', { id: id }, null, { label: 'واریزی حذف شد', delayMs: 5000 });
    }

    function openEditTx(id) {
      const t = state.transactions.find(x => x.id === id);
      if (!t) return;
      populateDropdowns(true);
      if (t.type === 'انتقال') {
        document.getElementById('trEditId').value = t.id;
        document.getElementById('trSheetTitle').textContent = 'ویرایش انتقال';
        document.getElementById('trSubmitBtn').textContent = 'ذخیره تغییرات';
        document.getElementById('trFrom').value = t.fromAccount;
        document.getElementById('trTo').value = t.toAccount;
        setMoneyInput('trAmount', t.amount);
        document.getElementById('trDate').value = t.date;
        document.getElementById('trNotes').value = t.notes || '';
        openSheet('transferSheet');
      } else {
        document.getElementById('txEditId').value = t.id;
        document.getElementById('txSheetTitle').textContent = 'ویرایش تراکنش';
        document.getElementById('txSubmitBtn').textContent = 'ذخیره تغییرات';
        setTxType(t.type, t.category);
        document.getElementById('txAccount').value = t.type === 'هزینه' ? t.fromAccount : t.toAccount;
        setMoneyInput('txAmount', t.amount);
        document.getElementById('txDate').value = t.date;
        document.getElementById('txNotes').value = stripNonIncomeMarker(t.notes || '');
        const exChkEd = document.getElementById('txExcludeIncome');
        if (exChkEd) exChkEd.checked = isNonIncomeDeposit(t);
        renderFreqChips('txFreqChips', 'tx'); updateTxAmountWords(); openSheet('txSheet');
      }
    }

    function submitTx(e) {
      e.preventDefault();
      const editId = document.getElementById('txEditId').value;
      const date = normalizeDateStr(document.getElementById('txDate').value, true);
      const amount = parseNum(document.getElementById('txAmount').value);
      if (!date || amount <= 0) return showToast('تاریخ و مبلغ معتبر وارد کن');
      const type = document.getElementById('txType').value;
      const acc = document.getElementById('txAccount').value;
      if (!acc) return showToast('ابتدا یک کارت بانکی تعریف کن');
      const existingTx = editId ? state.transactions.find(x => x.id === editId) : null;
      let txNotesVal = stripNonIncomeMarker(document.getElementById('txNotes').value.trim());
      const _txCatV = document.getElementById('txCategory').value; const exIncChecked = (type === 'درآمد') && !!((document.getElementById('txExcludeIncome') || {}).checked || isGiftNonIncomeCat(_txCatV));
      if (exIncChecked && !txNotesVal.includes(NON_INCOME_MARKER)) txNotesVal = (txNotesVal ? (txNotesVal + ' ') : '') + NON_INCOME_MARKER;
      if (!editId && type === 'درآمد' && document.getElementById('txCategory').value === 'حقوق ماهانه') {
        const sc = getSalaryConfig();
        if (sc && sc.amount > 0 && amount > sc.amount && !txNotesVal.includes('اضافه‌کار')) {
          txNotesVal = (txNotesVal || 'حقوق ماهانه') + ' (اضافه‌کار: +' + fmt(amount - sc.amount) + ' ت)';
        }
      }
      const payload = {
        id: editId || genId('tx'),
        date: date, type: type, category: document.getElementById('txCategory').value,
        fromAccount: type === 'هزینه' ? acc : '', toAccount: type === 'درآمد' ? acc : '',
        client: (type === 'هزینه' && document.getElementById('txClient')) ? (document.getElementById('txClient').value || '') : (existingTx ? (existingTx.client || '') : ''), amount: amount, notes: txNotesVal, excludeFromIncome: exIncChecked
      };
      if (type === 'هزینه' && payload.notes && (__txCatManualLock || (existingTx && existingTx.category !== payload.category))) learnVoiceCategory(payload.notes, payload.category);
      if (editId) {
        if (!updateTxSmart(payload, 'تراکنش ویرایش شد')) return;
        closeSheet('txSheet');
        return;
      }
      closeSheet('txSheet');
      setLastTrackedTxId(payload.id);
      enqueueOp('addTransaction', payload, 'تراکنش ثبت شد');
      if (type === 'درآمد' && cat === 'حقوق ماهانه') {
        const otChk = document.getElementById('txSettleOtChk');
        if (otChk && otChk.checked && otChk.dataset.ym && typeof settleOvertimeMonth === 'function') {
          settleOvertimeMonth(otChk.dataset.ym, 'with_salary', 0);
        }
      }
    }

    function submitTransfer(e) {
      e.preventDefault();
      const editId = document.getElementById('trEditId').value;
      const date = normalizeDateStr(document.getElementById('trDate').value, true);
      const fromAcc = document.getElementById('trFrom').value;
      const toAcc = document.getElementById('trTo').value;
      const amount = parseNum(document.getElementById('trAmount').value);
      if (!date || amount <= 0 || fromAcc === toAcc) return showToast('حساب مبدأ/مقصد و مبلغ معتبر وارد کن');
      const toObj = state.accounts.find(a => a.name === toAcc);
      const payload = {
        id: editId || genId('tx'),
        date: date, type: 'انتقال', category: (toObj && toObj.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
        fromAccount: fromAcc, toAccount: toAcc, client: '', amount: amount, notes: document.getElementById('trNotes').value.trim()
      };
      closeSheet('transferSheet');
      enqueueOp(editId ? 'updateTransaction' : 'addTransaction', payload, editId ? 'انتقال ویرایش شد' : 'انتقال انجام شد');
    }

    // تراکنشی که از یک دریافتی کارفرما یا کار ساخته شده (refId) باید از همان منبع حذف/ویرایش شود
    function getTxSource(t) {
      if (!t || !t.refId) return null;
      const pay = state.payments.find(p => p.id === t.refId);
      if (pay) return { kind: 'payment', pay: pay };
      const work = state.workItems.find(w => w.id === t.refId);
      if (work) return { kind: 'work', work: work };
      return null;
    }
    // خروجی: true یعنی حذف انجام شد
    function deleteTxSmart(id, toastMsg, undoOptions) {
      const t = state.transactions.find(x => x.id === id);
      const src = getTxSource(t);
      if (src && src.kind === 'work') {
        showToast('این تراکنش مربوط به کار «' + src.work.title + '» (' + src.work.client + ') است؛ از خود کار ویرایش یا حذفش کن');
        return false;
      }
      if (src && src.kind === 'payment') {
        enqueueOp('deletePayment', { id: src.pay.id }, undoOptions ? null : (toastMsg ? toastMsg + ' (دریافتی کارفرما هم حذف شد)' : ''), undoOptions ? Object.assign({}, undoOptions, { label: 'دریافتی ' + src.pay.client + ' و تراکنشش حذف شد' }) : undefined);
        return true;
      }
      enqueueOp('deleteTransaction', { id: id }, undoOptions ? null : toastMsg, undoOptions);
      return true;
    }
    // ویرایش تراکنش متصل به دریافتی: همان دریافتی ویرایش شود تا طلب کارفرما و موجودی کارت هماهنگ بماند
    function updateTxSmart(payload, toastMsg) {
      const t = state.transactions.find(x => x.id === payload.id);
      const src = getTxSource(t);
      if (src && src.kind === 'work') {
        showToast('این تراکنش مربوط به کار «' + src.work.title + '» است؛ از خود کار ویرایشش کن');
        return false;
      }
      if (src && src.kind === 'payment') {
        if (payload.type !== 'درآمد') { showToast('این تراکنش دریافتی کارفرماست و فقط می‌تواند واریز باشد'); return false; }
        enqueueOp('updatePayment', {
          id: src.pay.id, date: payload.date, client: src.pay.client, amount: payload.amount,
          method: src.pay.method || '', notes: payload.notes || src.pay.notes || '', toAccount: payload.toAccount || src.pay.toAccount || ''
        }, toastMsg ? toastMsg + ' (دریافتی کارفرما هم به‌روز شد)' : '');
        return true;
      }
      enqueueOp('updateTransaction', payload, toastMsg);
      return true;
    }
    function handleDeleteTx(id) {
      deleteTxSmart(id, '', { label: 'تراکنش حذف شد', delayMs: 5000 });
    }

    function openAccountModal(defaultType, editObj) {
      if (editObj) {
        document.getElementById('accEditId').value = editObj.id;
        document.getElementById('accName').value = editObj.name;
        setMoneyInput('accInitial', editObj.initialBalance || 0);
        document.getElementById('accCardNum').value = editObj.cardNumber || '';
        const ah = document.getElementById('accHolder'); if (ah) ah.value = getCardHoldersMap()[editObj.name] || '';
        const ad = document.getElementById('accIncludeDaily'); if (ad) ad.checked = isCardIncludedInDaily(editObj);
        selectAccountColor(getCardColorsMap()[editObj.name] || '');
        document.getElementById('accNotes').value = editObj.notes || '';
        setAccType(editObj.type || 'کارت بانکی', true);
        document.getElementById('accSubmitBtn').textContent = 'ذخیره تغییرات';
        document.getElementById('accArchiveBtn').style.display = 'block';
      } else {
        document.getElementById('accEditId').value = '';
        const _adNew = document.getElementById('accIncludeDaily'); if (_adNew) _adNew.checked = true;
        document.getElementById('accName').value = '';
        document.getElementById('accInitial').value = '0';
        document.getElementById('accCardNum').value = '';
        const ah = document.getElementById('accHolder'); if (ah) ah.value = '';
        selectAccountColor('');
        document.getElementById('accNotes').value = '';
        setAccType(defaultType || 'کارت بانکی', false);
        document.getElementById('accSubmitBtn').textContent = 'ذخیره';
        document.getElementById('accArchiveBtn').style.display = 'none';
      }
      openSheet('accountSheet');
    }
    function openEditAccountById(id) { const a = state.accounts.find(x => x.id === id); if (a) openAccountModal(a.type, a); }

    function setAccType(val, isEdit) {
      document.getElementById('accType').value = 'کارت بانکی';
      document.getElementById('accModalTitle').textContent = isEdit ? 'ویرایش کارت بانکی' : 'افزودن کارت بانکی';
      document.getElementById('accNameLbl').textContent = 'نام کارت بانکی';
      document.getElementById('accCardNumWrap').style.display = 'block';
    }

    function submitAccount(e) {
      e.preventDefault();
      const editId = document.getElementById('accEditId').value;
      const name = normFa(document.getElementById('accName').value);
      if (!name) return showToast('نام حساب الزامی است');
      if (!editId && state.accounts.some(a => a.name === name)) return showToast('این نام از قبل وجود دارد');
      const payload = {
        id: editId || genId('ac'),
        name: name, type: document.getElementById('accType').value,
        initialBalance: parseNum(document.getElementById('accInitial').value),
        cardNumber: document.getElementById('accType').value === 'باکس بلو' ? '' : document.getElementById('accCardNum').value.trim(),
        notes: document.getElementById('accNotes').value.trim()
      };
      const prevAcc = editId ? state.accounts.find(a => a.id === editId) : null;
      const oldAccName = prevAcc ? prevAcc.name : '';
      const holderVal = ((document.getElementById('accHolder') || {}).value || '').trim();
      const colorVal = ((document.getElementById('accColor') || {}).value || '').trim();
      if (oldAccName && oldAccName !== name) {
        setCardHolderName(oldAccName, '');
        setCardCustomColor(oldAccName, '');
      }
      setCardHolderName(name, holderVal);
      const _incDailyEl = document.getElementById('accIncludeDaily');
      if (_incDailyEl) setCardIncludedInDaily(name, !!_incDailyEl.checked);
      setCardCustomColor(name, colorVal);
      closeSheet('accountSheet');
      enqueueOp(editId ? 'updateAccount' : 'addAccount', payload, editId ? 'حساب ویرایش شد' : 'حساب اضافه شد');
      if (oldAccName && oldAccName !== name) {
        const subs = getSubs(); let sc = false;
        subs.forEach(s => {
          if (s.card === oldAccName) { s.card = name; sc = true; }
          if (s.lastPaidCard === oldAccName) { s.lastPaidCard = name; sc = true; }
          if (s.reimbursedCard === oldAccName) { s.reimbursedCard = name; sc = true; }
          Object.values(s.history || {}).forEach(e => {
            if (!e) return;
            if (e.paidCard === oldAccName) { e.paidCard = name; sc = true; }
            if (e.reimbCard === oldAccName) { e.reimbCard = name; sc = true; }
          });
        });
        if (sc) saveSubs(subs);
        const lbs = getLockedBills(); let lc = false;
        lbs.forEach(b => { if (b.card === oldAccName) { b.card = name; lc = true; } });
        if (lc) saveLockedBills(lbs);
        const gls = getGoals(); let gc = false;
        gls.forEach(g => { if (g.card === oldAccName) { g.card = name; gc = true; } });
        const _cdm = getCardDailyMap();
        if (Object.prototype.hasOwnProperty.call(_cdm, oldAccName)) {
          _cdm[name] = _cdm[oldAccName];
          delete _cdm[oldAccName];
          try { localStorage.setItem(CARD_DAILY_KEY, JSON.stringify(_cdm)); } catch (e) {}
        }
        if (gc) saveGoals(gls);
        const dbs = getDebts(); let dc = false;
        dbs.forEach(d => { if (d.card === oldAccName) { d.card = name; dc = true; } });
        if (dc) saveDebts(dbs);
        const rems = getReminders(); let rc = false;
        rems.forEach(r => { if (r.card === oldAccName) { r.card = name; rc = true; } });
        if (rc) saveReminders(rems);
        const cls = getCustomLocks(); let clc = false;
        cls.forEach(l => { if (l.card === oldAccName) { l.card = name; clc = true; } });
        if (clc) saveCustomLocks(cls);
        try {
          const salCfg = getSalaryConfig();
          if (salCfg && salCfg.account === oldAccName) {
            salCfg.account = name;
            localStorage.setItem('cutkif_salary_cfg', JSON.stringify(salCfg));
            queueCloudExtrasSync('appExtras', getAppExtrasObj());
          }
        } catch (e) {}
        try {
          if (localStorage.getItem(INV_CARD_KEY) === oldAccName) {
            localStorage.setItem(INV_CARD_KEY, name);
            queueCloudExtrasSync('appExtras', getAppExtrasObj());
          }
          const cOrd = getSavedCardOrder();
          if (cOrd.includes(oldAccName)) saveCardOrder(cOrd.map(x => x === oldAccName ? name : x));
        } catch (e) {}
      }
    }

    function handleArchiveAccount() {
      const id = document.getElementById('accEditId').value;
      if (!id) return;
      const acc = state.accounts.find(a => a.id === id);
      const hasTx = acc && state.transactions.some(t => t.fromAccount === acc.name || t.toAccount === acc.name);
      closeSheet('accountSheet');
      if (hasTx) {
        if (!confirm('این حساب تراکنش دارد؛ برای حفظ تاریخچه مالی بایگانی (مخفی) شود؟')) return;
        if (acc && activeCardFilter === acc.name) activeCardFilter = '';
        try { if (acc && localStorage.getItem(INV_CARD_KEY) === acc.name) localStorage.removeItem(INV_CARD_KEY); } catch (e) {}
        enqueueOp('archiveAccount', { id: id, archived: true }, 'حساب بایگانی شد (تاریخچه محفوظ ماند)');
      } else {
        if (!confirm('این حساب هیچ تراکنشی ندارد؛ حذف شود؟')) return;
        if (acc) {
          if (activeCardFilter === acc.name) activeCardFilter = '';
          setCardHolderName(acc.name, '');
          setCardCustomColor(acc.name, '');
          try { if (localStorage.getItem(INV_CARD_KEY) === acc.name) localStorage.removeItem(INV_CARD_KEY); } catch (e) {}
        }
        enqueueOp('deleteAccount', { id: id }, 'حساب حذف شد');
      }
    }

    function openClientModal() { document.getElementById('newClientName').value = ''; openSheet('clientSheet'); }
    function submitClient(e) {
      e.preventDefault();
      const name = normFa(document.getElementById('newClientName').value);
      if (!name) return;
      if (state.clients.some(c => c.name === name)) return showToast('این کارفرما از قبل وجود دارد');
      closeSheet('clientSheet');
      enqueueOp('addClient', { id: genId('cl'), name: name }, 'کارفرما اضافه شد');
    }

    // ==================== راه‌اندازی، App Shortcuts و پس‌زمینه ====================
    if (EMBEDDED_ICON_URI && EMBEDDED_ICON_URI.startsWith('data:image')) {
      document.getElementById('headerLogoImg').src = EMBEDDED_ICON_URI;
      document.getElementById('pinLogoImg').src = EMBEDDED_ICON_URI;
    }

    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }

    let __swReg = null;
    let __swReloaded = false;
    function forceCheckUpdate() {
      if (!('serviceWorker' in navigator)) { location.reload(); return; }
      showToast('در حال بررسی نسخه جدید...');
      Promise.resolve(__swReg ? __swReg.update() : navigator.serviceWorker.getRegistration().then(r => r && r.update()))
        .then(() => {
          if (window.caches) {
            return caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
          }
        })
        .then(() => { location.reload(); })
        .catch(() => { location.reload(); });
    }
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (__swReloaded) return;
        __swReloaded = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
        __swReg = reg;
        if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING');
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              nw.postMessage('SKIP_WAITING');
            }
          });
        });
        reg.update().catch(() => {});
      }).catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && __swReg) {
          __swReg.update().catch(() => {});
        }
      });
    }

    window.addEventListener('online', () => { showToast('اینترنت وصل شد، در حال همگام‌سازی...'); syncNow(false); });
    window.addEventListener('offline', () => { updateSyncUI('offline', 'حالت آفلاین فعال'); });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        bgHiddenAt = Date.now();
      } else {
        if (bgHiddenAt && (Date.now() - bgHiddenAt) >= getLockTimeoutMs()) openPinLockIfEnabled();
        if (offlineQueue.length && navigator.onLine) scheduleFlush();
      }
    });

    // تایمر ۶۰ ثانیه‌ای برای ارسال خودکار صف آفلاین
    setInterval(() => {
      if (document.visibilityState === 'visible' && offlineQueue.length && navigator.onLine && !isSyncing) scheduleFlush();
    }, 60000);


    // ==================== ۱. کشیدن به پایین برای همگام‌سازی (Pull-to-Refresh) ====================
    (function setupPullToRefresh() {
      let startY = 0, pulling = false, pulledDist = 0;
      const ind = document.getElementById('ptrIndicator');
      window.addEventListener('touchstart', (e) => {
        if (window.scrollY > 2 || anySheetOpen() || isSyncing) { pulling = false; return; }
        startY = e.touches[0].clientY;
        pulling = true;
        pulledDist = 0;
      }, { passive: true });
      window.addEventListener('touchmove', (e) => {
        if (!pulling) return;
        const dy = e.touches[0].clientY - startY;
        if (dy <= 0) { pulling = false; return; }
        pulledDist = Math.min(dy * 0.45, 76);
        if (pulledDist > 12 && ind) {
          ind.classList.add('visible');
          ind.style.transform = 'translate(-50%, ' + Math.round(pulledDist - 36) + 'px)';
          ind.textContent = pulledDist >= 56 ? '↻ رها کن برای همگام‌سازی' : '↓ بکش برای همگام‌سازی';
        }
      }, { passive: true });
      window.addEventListener('touchend', () => {
        if (!pulling) return;
        pulling = false;
        if (ind) {
          ind.classList.remove('visible');
          ind.style.transform = 'translate(-50%, -48px)';
        }
        if (pulledDist >= 56) syncNow(true);
        pulledDist = 0;
      }, { passive: true });
    })();

    // ==================== ۲. پیش‌نویس خودکار فرم‌ها (Auto-Draft) ====================
    const DRAFT_FIELDS = {
      batch: ['bClient', 'bDate', 'bHours', 'bShootFee', 'bGearDesc', 'bGearFee', 'bVidCount', 'bVidPrefix', 'bVidPrice', 'bDueDate', 'bNotes'],
      work: ['wClient', 'wTitle', 'wQty', 'wAmount', 'wDate', 'wDueDate', 'wNotes']
    };
    function saveFormDraft(kind) {
      if (kind === 'work' && document.getElementById('wEditId').value) return;
      const fields = DRAFT_FIELDS[kind];
      if (!fields) return;
      const data = {};
      let hasAny = false;
      fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          data[id] = el.value;
          if (id !== 'bDate' && id !== 'wDate' && id !== 'bVidCount' && id !== 'bVidPrefix' && id !== 'wQty' && String(el.value || '').trim()) hasAny = true;
        }
      });
      try {
        if (hasAny) localStorage.setItem('cutkif_draft_' + kind, JSON.stringify(data));
        else localStorage.removeItem('cutkif_draft_' + kind);
      } catch (e) {}
    }
    function restoreFormDraft(kind) {
      const pill = document.getElementById(kind + 'DraftPill');
      if (pill) pill.classList.remove('show');
      try {
        const raw = localStorage.getItem('cutkif_draft_' + kind);
        if (!raw) return false;
        const data = JSON.parse(raw);
        Object.keys(data || {}).forEach(id => {
          const el = document.getElementById(id);
          if (el && data[id] !== undefined && data[id] !== '') el.value = data[id];
        });
        if (pill) pill.classList.add('show');
        return true;
      } catch (e) { return false; }
    }
    function clearFormDraft(kind) {
      try { localStorage.removeItem('cutkif_draft_' + kind); } catch (e) {}
      const pill = document.getElementById(kind + 'DraftPill');
      if (pill) pill.classList.remove('show');
    }

    // ==================== ۳. خلاصه عملکرد ماهانه ====================
    function openMonthlySummary() {
      const sel = document.getElementById('msMonthSelect');
      const months = new Set([monthKeyFromDate(todayJalali())]);
      state.transactions.forEach(t => { const m = monthKeyFromDate(t.date); if (m) months.add(m); });
      state.workItems.forEach(w => { const m = monthKeyFromDate(w.date); if (m) months.add(m); });
      const sorted = Array.from(months).sort().reverse();
      sel.innerHTML = sorted.map(m => '<option value="' + m + '">' + formatMonthLabel(m) + '</option>').join('');
      renderMonthlySummary();
      openSheet('monthlySummarySheet');
    }
    function renderMonthlySummary() {
      const m = document.getElementById('msMonthSelect').value;
      const txs = state.transactions.filter(t => monthKeyFromDate(t.date) === m);
      const works = state.workItems.filter(w => monthKeyFromDate(w.date) === m && w.status !== 'لغو شده');
      const qSum = arr => arr.reduce((s, w) => s + (Number(w.qty) || 1), 0);
      const deliveredVids = qSum(works.filter(w => isWorkUnit(w) && isWorkDone(w)));
      const pendingVids = qSum(works.filter(w => isWorkUnit(w) && isWorkOpen(w)));
      const salaryInc = txs.filter(t => t.type === 'درآمد' && t.category === 'حقوق ماهانه').reduce((s, t) => s + t.amount, 0);
      const projInc = txs.filter(t => t.type === 'درآمد' && (t.category === 'درآمد پروژه' || t.client)).reduce((s, t) => s + t.amount - incomeLiabilityOf(t), 0);
      const totalInc = realIncomeOf(txs);
      const totalExp = netExpenseOf(txs);
      const netSave = totalInc - totalExp;

      const byClient = {};
      works.filter(w => w.status === 'تحویل شده' || w.status === 'انجام شده').forEach(w => { byClient[w.client] = (byClient[w.client] || 0) + w.amount; });
      const topEntry = Object.entries(byClient).sort((a, b) => b[1] - a[1])[0];

      document.getElementById('msContent').innerHTML =
        '<div class="ms-hero">' +
          '<div class="ms-lbl">پس‌انداز خالص ' + escapeHtml(formatMonthLabel(m)) + '</div>' +
          '<div class="ms-val" style="font-size:22px;color:' + (netSave >= 0 ? 'var(--success)' : 'var(--danger)') + ';">' + maskAmt(fmtSigned(netSave)) + ' تومان</div>' +
        '</div>' +
        '<div class="ms-grid">' +
          '<div class="ms-box"><div class="ms-lbl">درآمد پروژه‌ها</div><div class="ms-val" style="color:var(--success);">' + maskAmt(fmt(projInc)) + '</div></div>' +
          '<div class="ms-box"><div class="ms-lbl">حقوق ماهانه</div><div class="ms-val" style="color:var(--primary);">' + maskAmt(fmt(salaryInc)) + '</div></div>' +
          '<div class="ms-box"><div class="ms-lbl">جمع کل هزینه‌ها</div><div class="ms-val" style="color:var(--danger);">' + maskAmt(fmt(totalExp)) + '</div></div>' +
          (typeof modelWorkStatBox === 'function' ? modelWorkStatBox(works, deliveredVids, pendingVids) : '<div class="ms-box"><div class="ms-lbl">ویدیوهای تحویلی</div><div class="ms-val">' + toFa(deliveredVids) + ' <span style="font-size:11px;color:var(--muted);">(' + toFa(pendingVids) + ' در ادیت)</span></div></div>') +
        '</div>' +
        (topEntry
          ? '<div class="row-card" style="margin-bottom:0;"><div class="row-top" style="align-items:center;"><span class="row-title">برترین کارفرمای ماه</span><strong style="color:var(--primary);">' + escapeHtml(topEntry[0]) + '</strong></div><div class="row-sub">مجموع کار تحویلی: ' + maskAmt(fmt(topEntry[1])) + ' تومان</div></div>'
          : '<div class="row-sub" style="text-align:center;">در این ماه هنوز کار تحویلی ثبت نشده است.</div>') +
        '<div class="row-card" style="margin-top:8px;margin-bottom:0;border-color:var(--primary);">' +
          '<div class="row-head"><span class="row-title">پیش‌بینی مانده پایان ماه</span><strong style="color:var(--primary);">' + maskAmt(fmtSigned(getActiveTotalBalance() + state.clients.reduce((s,c)=>s+Math.max(0,c.balance),0) - getTotalLockedThisMonth())) + ' تومان</strong></div>' +
          '<div class="row-sub">موجودی فعلی + طلب کارفرماها − مبالغ قفل‌شده باقی‌مانده این ماه</div>' +
        '</div>' +
        (typeof monthReviewHtml === 'function' ? monthReviewHtml(m) : '');
    }

    // ==================== ۴. اقساط و یادآورهای سررسید ====================
    const REM_KEY = 'cutkif_reminders_v1';
    function getReminders() { return getActiveSectionArray(REM_KEY); }
    function saveReminders(arr) {
      const full = saveMergedSectionArray(REM_KEY, arr);
      queueCloudExtrasSync('reminders', full);
    }
    function daysUntilJalali(dateStr) {
      const p = parseJalaliParts(dateStr);
      if (!p) return 9999;
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const target = new Date(gy, gm - 1, gd);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.round((target - today) / 86400000);
    }
    function setTasksSubTab(tab) {
      const t = tab === 'reminders' ? 'reminders' : 'works';
      document.getElementById('segTaskWorks').classList.toggle('active', t === 'works');
      document.getElementById('segTaskReminders').classList.toggle('active', t === 'reminders');
      document.getElementById('tasksWorksPane').style.display = t === 'works' ? 'block' : 'none';
      document.getElementById('tasksRemindersPane').style.display = t === 'reminders' ? 'block' : 'none';
      if (t === 'reminders') renderReminders();
      syncSegForBtn(document.getElementById(t === 'reminders' ? 'segTaskReminders' : 'segTaskWorks'), true);
    }
    function setRemKind(kind) {
      const k = kind === 'fin' ? 'fin' : 'cal';
      const inp = document.getElementById('remKind'); if (inp) inp.value = k;
      const _rkSeg = document.getElementById('remKindPills');
      if (_rkSeg) {
        _rkSeg.querySelectorAll('.seg-btn, .pill').forEach(p => p.classList.toggle('active', p.dataset.val === k));
        requestAnimationFrame(() => syncSegmentedGlass(_rkSeg, true));
      }
      const isFin = k === 'fin';
      ['remLinkWrap', 'remAmtWrap', 'remCardWrap', 'remLockWrap'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = isFin ? '' : 'none';
      });
      const row = document.getElementById('remDateAmtRow');
      if (row) row.classList.toggle('two-col', isFin);
      const tInp = document.getElementById('remTitle');
      if (tInp) tInp.placeholder = isFin ? 'مثلاً قسط لنز، چک اجاره، تمدید اینترنت' : 'مثلاً: وقت دندان‌پزشکی، تمدید بیمه، معاینه فنی';
      const tLbl = document.getElementById('remTitleLbl');
      if (tLbl) tLbl.textContent = isFin ? 'عنوان سررسید یا قسط' : 'عنوان یادآوری تقویمی';
      const st = document.getElementById('remSheetTitle');
      if (st) st.textContent = isFin ? 'ثبت یادآور مالی / قسط' : 'ثبت یادآوری تقویمی';
    }
    function openCalendarReminderForDay(jy, jm, jd) {
      const dStr = jy + '/' + pad2(jm) + '/' + pad2(jd);
      openReminderModal('cal', dStr);
    }
    let editingReminderId = null;
    function openReminderModal(defaultKind, defaultDate) {
      editingReminderId = null;
      const tHead = document.getElementById('remSheetTitle');
      if (tHead) tHead.textContent = 'ثبت یادآور';
      const sBtn = document.getElementById('remSubmitBtn');
      if (sBtn) sBtn.textContent = 'ذخیره یادآور';
      document.getElementById('remTitle').value = '';
      document.getElementById('remAmount').value = '';
      document.getElementById('remDueDate').value = defaultDate || todayJalali();
      const rl = document.getElementById('remLocked');
      if (rl) { rl.checked = false; rl.disabled = false; }
      setRemKind(defaultKind === 'fin' ? 'fin' : 'cal');
      const sel = document.getElementById('remCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const linkSel = document.getElementById('remLinkRef');
      if (linkSel) {
        const bills = getLockedBills().filter(b => !billIsFinished(b));
        const works = (state.workItems || []).filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
        let opts = '<option value="">یادآور مستقل (بدون اتصال)</option>';
        if (bills.length) {
          opts += '<optgroup label="اقساط ماهانه ثبت‌شده">' + bills.map(b => '<option value="lb:' + escapeHtml(b.id) + '">قسط: ' + escapeHtml(b.title) + ' (' + fmt(b.amount) + ' ت)</option>').join('') + '</optgroup>';
        }
        const openDebts = getDebts().filter(d => !d.settled);
        if (openDebts.length) {
          opts += '<optgroup label="قرض و دنگ باز">' + openDebts.map(d => '<option value="debt:' + escapeHtml(d.id) + '">' + (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + escapeHtml(d.person) + ' (' + fmt(d.amount) + ' ت)</option>').join('') + '</optgroup>';
        }
        if (works.length) {
          opts += '<optgroup label="کارهای در جریان">' + works.slice(0, 20).map(w => '<option value="work:' + escapeHtml(w.id) + '">کار: ' + escapeHtml(w.title) + ' (' + escapeHtml(w.client) + ')</option>').join('') + '</optgroup>';
        }
        linkSel.innerHTML = opts;
        linkSel.value = '';
      }
      openSheet('reminderSheet');
    }

    function openEditReminderModal(id) {
      const r = getReminders().find(x => x.id === id);
      if (!r) return;
      const isFin = r.kind === 'financial' || (Number(r.amount) > 0) || !!r.linkedBillId || !!r.linkedWorkId;
      openReminderModal(isFin ? 'fin' : 'cal', r.dueDate || todayJalali());
      editingReminderId = r.id;
      const tHead = document.getElementById('remSheetTitle');
      if (tHead) tHead.textContent = isFin ? 'ویرایش یادآور مالی' : 'ویرایش یادآوری تقویمی';
      const sBtn = document.getElementById('remSubmitBtn');
      if (sBtn) sBtn.textContent = 'ذخیره تغییرات';
      document.getElementById('remTitle').value = r.title || '';
      document.getElementById('remDueDate').value = r.dueDate || todayJalali();
      document.getElementById('remAmount').value = r.amount > 0 ? fmt(r.amount) : '';
      const sel = document.getElementById('remCard');
      if (sel && r.card) sel.value = r.card;
      const rl = document.getElementById('remLocked');
      if (rl) rl.checked = !!r.locked;
      const linkSel = document.getElementById('remLinkRef');
      if (linkSel) {
        if (r.linkedBillId) linkSel.value = 'lb:' + r.linkedBillId;
        else if (r.linkedDebtId) linkSel.value = 'debt:' + r.linkedDebtId;
        else if (r.linkedWorkId) linkSel.value = 'work:' + r.linkedWorkId;
        else linkSel.value = '';
      }
    }

    function onRemLinkRefChange() {
      const linkSel = document.getElementById('remLinkRef');
      const val = linkSel ? linkSel.value : '';
      const rl = document.getElementById('remLocked');
      if (!val) {
        if (rl) rl.disabled = false;
        return;
      }
      if (val.startsWith('lb:')) {
        const bid = val.slice(3);
        const b = getLockedBills().find(x => x.id === bid);
        if (b) {
          document.getElementById('remTitle').value = b.title;
          document.getElementById('remAmount').value = fmt(b.amount);
          const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
          const day = Math.min(jalaliMonthDays(p[0], p[1]), Number(b.payDay || b.dueDay) || 15);
          document.getElementById('remDueDate').value = p[0] + '/' + pad2(p[1]) + '/' + pad2(day);
          const sel = document.getElementById('remCard');
          if (sel && b.card) sel.value = b.card;
          if (rl) { rl.checked = false; rl.disabled = true; }
        }
      } else if (val.startsWith('debt:')) {
        const did = val.slice(5);
        const d = getDebts().find(x => x.id === did);
        if (d) {
          document.getElementById('remTitle').value = (d.type === 'owed_to_me' ? 'دریافت طلب از ' : 'پرداخت بدهی به ') + d.person;
          document.getElementById('remAmount').value = d.amount ? fmt(d.amount) : '';
          if (d.dueDate) document.getElementById('remDueDate').value = d.dueDate;
          const sel = document.getElementById('remCard');
          if (sel && d.card) sel.value = d.card;
          if (rl) { rl.checked = false; rl.disabled = !!d.locked; }
        }
      } else if (val.startsWith('work:')) {
        const wid = val.slice(5);
        const w = (state.workItems || []).find(x => x.id === wid);
        if (w) {
          document.getElementById('remTitle').value = 'تحویل: ' + w.title + (w.client ? (' (' + w.client + ')') : '');
          document.getElementById('remAmount').value = w.amount ? fmt(w.amount) : '';
          if (w.dueDate) document.getElementById('remDueDate').value = w.dueDate;
          if (rl) { rl.checked = false; rl.disabled = false; }
        }
      }
    }
    // v58: یادآوری که به قسط یا قرض/دنگ وصل است جزو همان مورد است و جدا در هیچ فهرستی نمی‌آید (یک منبع حقیقت)
    function remMergedIntoBill(r) {
      if (!r) return false;
      if (r.autoMerged) return true;
      if (r.linkedBillId && getLockedBills().some(b => b.id === r.linkedBillId)) return true;
      if (r.linkedDebtId && getDebts().some(d => d.id === r.linkedDebtId)) return true;
      return false;
    }
    // یادآورهای قدیمیِ متصل به قرض/دنگ: تاریخشان به خود قرض منتقل می‌شود تا فقط یک مورد بماند
    // بدون پرچم یک‌باره: داده‌ای که بعداً از ابر می‌رسد هم منتقل می‌شود (فقط وقتی کاری برای انجام هست می‌نویسد)
    function migrateDebtLinkedReminders() {
      const rems = getReminders();
      if (!rems.some(r => r.linkedDebtId && !r.done)) return;
      const debts = getDebts();
      let dCh = false;
      rems.forEach(r => {
        if (r.done || !r.linkedDebtId || !r.dueDate) return;
        const d = debts.find(x => x.id === r.linkedDebtId);
        if (d && !d.settled && !d.dueDate) { d.dueDate = r.dueDate; dCh = true; }
      });
      if (dCh) saveDebts(debts);
    }
    function debtDueTitle(d) { return (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person; }
    function clearDebtDueDate(id) {
      const list = getDebts();
      const d = list.find(x => x.id === id);
      if (!d) return;
      d.dueDate = '';
      saveDebts(list);
      renderHome(); renderHomeDueBanner(); renderReminders();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      showToast('تاریخ ' + debtDueTitle(d) + ' برداشته شد');
    }
    function submitReminder(e) {
      e.preventDefault();
      const kind = ((document.getElementById('remKind') || {}).value === 'fin') ? 'financial' : 'calendar';
      const title = document.getElementById('remTitle').value.trim();
      const dueDate = normalizeDateStr(document.getElementById('remDueDate').value, true);
      if (!title) return showToast('عنوان یادآور را وارد کن');
      if (!dueDate) return showToast('تاریخ معتبر نیست (مثلاً ۱۴۰۵/۰۹/۱۵)');
      if (kind === 'calendar') {
        const list = getReminders();
        if (editingReminderId) {
          const idx = list.findIndex(x => x.id === editingReminderId);
          if (idx >= 0) {
            list[idx] = Object.assign({}, list[idx], { kind: 'calendar', title, amount: 0, dueDate, card: '', locked: false, linkedBillId: '', linkedDebtId: '', linkedWorkId: '', autoMerged: false });
          }
        } else {
          list.push({ id: genId('rem'), kind: 'calendar', title, amount: 0, dueDate, card: '', locked: false, linkedBillId: '', linkedDebtId: '', linkedWorkId: '', done: false, autoMerged: false });
        }
        const wasEdit = !!editingReminderId;
        editingReminderId = null;
        saveReminders(list);
        closeSheet('reminderSheet');
        renderHome();
        renderHomeDueBanner();
        renderReminders();
        if (document.getElementById('miniCalSheet') && document.getElementById('miniCalSheet').classList.contains('open')) renderMiniCal();
        return showToast(wasEdit ? 'یادآوری تقویمی ویرایش شد' : 'یادآوری تقویمی ثبت شد');
      }
      const amount = parseNum(document.getElementById('remAmount').value);
      const card = document.getElementById('remCard').value;
      const linkVal = (document.getElementById('remLinkRef') || {}).value || '';
      const linkedBillId = linkVal.startsWith('lb:') ? linkVal.slice(3) : '';
      const linkedDebtId = linkVal.startsWith('debt:') ? linkVal.slice(5) : '';
      const linkedWorkId = linkVal.startsWith('work:') ? linkVal.slice(5) : '';
      const locked = !linkedBillId && !linkedDebtId && !!(document.getElementById('remLocked') && document.getElementById('remLocked').checked && amount > 0 && card);
      if (linkedDebtId) {
        const dl = getDebts();
        const dd = dl.find(x => x.id === linkedDebtId);
        if (dd && !dd.settled) {
          dd.dueDate = dueDate;
          saveDebts(dl);
          closeSheet('reminderSheet');
          renderHome();
          renderHomeDueBanner();
          renderReminders();
          if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
          return showToast('یادآور ' + debtDueTitle(dd) + ' روی ' + toFa(dueDate) + ' تنظیم شد');
        }
      }
      const list = getReminders();
      const wasEdit = !!editingReminderId;
      if (editingReminderId) {
        const idx = list.findIndex(x => x.id === editingReminderId);
        if (idx >= 0) {
          list[idx] = Object.assign({}, list[idx], { kind: 'financial', title, amount, dueDate, card, locked, linkedBillId, linkedDebtId: '', linkedWorkId, autoMerged: !!linkedBillId });
        }
      } else {
        list.push({ id: genId('rem'), kind: 'financial', title, amount, dueDate, card, locked, linkedBillId, linkedDebtId: '', linkedWorkId, done: false, autoMerged: !!linkedBillId });
      }
      editingReminderId = null;
      saveReminders(list);
      closeSheet('reminderSheet');
      renderHome();
      if (typeof dirtyViews !== 'undefined') { dirtyViews.home = true; dirtyViews.wallet = true; dirtyViews.tasks = true; dirtyViews.clients = true; }
      renderHomeDueBanner();
      renderReminders();
      if (typeof renderLockedBills === 'function') renderLockedBills();
      if (typeof renderGoals === 'function') renderGoals();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      if (typeof renderWalletSubsPane === 'function') renderWalletSubsPane();
      if (typeof renderWallet === 'function') renderWallet();
      if (typeof renderWorks === 'function') renderWorks();
      if (document.getElementById('miniCalSheet') && document.getElementById('miniCalSheet').classList.contains('open') && typeof renderMiniCal === 'function') renderMiniCal();
      showToast(wasEdit ? 'یادآور ویرایش شد' : (linkedBillId ? 'یادآور داخل همان قسط ماهانه ادغام شد' : ((linkedWorkId ? 'یادآور متصل به کار ثبت شد' : 'یادآور مالی ثبت شد'))));
    }
    function markReminderPaid(id, logExpense) {
      const list = getReminders();
      const item = list.find(x => x.id === id);
      if (!item || item.done) return;
      item.done = true;
      saveReminders(list);
      if (item.linkedBillId) {
        const curM = monthKeyFromDate(todayJalali());
        const b = getLockedBills().find(x => x.id === item.linkedBillId);
        if (b && billUnpaidMonths(b).length && logExpense) {
          payLockedBill(b.id);
          return;
        }
        showToast('یادآور متصل به قسط انجام شد');
      } else if (item.linkedDebtId) {
        const d = getDebts().find(x => x.id === item.linkedDebtId);
        if (d && !d.settled && logExpense) {
          settleDebt(d.id, item.card || d.card);
          return;
        }
        showToast('یادآور متصل به قرض/دنگ انجام شد');
      } else if (item.linkedWorkId) {
        const w = (state.workItems || []).find(x => x.id === item.linkedWorkId);
        if (isWorkOpen(w)) {
          enqueueOp('updateWorkStatus', { id: w.id, newStatus: 'تحویل شده', finalAmount: w.amount }, 'یادآور انجام و کار تحویل شد');
        } else {
          showToast('یادآور انجام شد');
        }
      } else if (logExpense && item.amount > 0) {
        const remCard = resolveActiveCardName(item.card);
        if (!remCard) {
          showToast('یادآور انجام شد، ولی کارت فعالی برای ثبت هزینه نیست');
        } else {
          enqueueOp('addTransaction', {
            id: genId('tx'), date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
            amount: item.amount, fromAccount: remCard, toAccount: '', notes: item.title
          }, remCard !== item.card ? ('کارت «' + item.card + '» بایگانی شده؛ پرداخت از ' + remCard + ' کسر شد') : 'پرداخت ثبت و از کارت کسر شد');
        }
      } else {
        showToast('یادآور انجام شد');
      }
      renderHome();
      renderWalletPlanPane();
      renderHomeDueBanner();
      renderReminders();
    }
    function deleteReminder(id) {
      const list = getReminders().filter(x => x.id !== id);
      saveReminders(list);
      renderHome();
      renderWalletPlanPane();
      renderHomeDueBanner();
      renderReminders();
      showToast('یادآور حذف شد');
    }
    function renderHomeDueBanner() {
      const el = document.getElementById('homeDueBanner');
      if (!el) return;
      const curM = monthKeyFromDate(todayJalali());
      const alerts = [];
      reconcileLockedBillsWithTransactions();
      linkDuplicateBillReminders();
      migrateDebtLinkedReminders();
      getReminders().filter(r => !r.done && !remMergedIntoBill(r) && daysUntilJalali(r.dueDate) <= 2).forEach(r => {
        alerts.push({ d: daysUntilJalali(r.dueDate), title: r.title, amount: r.amount || 0, act: "switchView('tasks'); setTasksSubTab('reminders');" });
      });
      getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM)).forEach(s => {
        const d = daysUntilRenewDay(s.renewDay);
        if (d <= 2) alerts.push({ d: d, title: (s.companyCovered ? 'تمدید اشتراک شرکتی ' : 'تمدید اشتراک ') + s.title + (s.currency !== 'IRT' ? (' (' + formatSubOrigPrice(s) + ')') : ''), amount: s.companyCovered ? 0 : subAmountToToman(s), act: "switchView('wallet'); setWalletSubTab('plan', 'subs');" });
      });
      getLockedBills().forEach(b => {
        const inf = billDueInfo(b);
        if (!inf.paid && inf.daysLeft <= 2) { const _remYm = typeof billRemainingForMonth === 'function' ? billRemainingForMonth(b, inf.ym || curM) : (b.amount || 0); const _dueA = inf.overdueMonths > 1 ? ((b.amount || 0) * (inf.overdueMonths - 1) + _remYm) : _remYm; alerts.push({ d: inf.daysLeft, title: b.title, amount: _dueA, act: "switchView('wallet'); setWalletSubTab('plan', 'bills');" }); }
      });
      getDebts().filter(d => !d.settled && d.dueDate && daysUntilJalali(d.dueDate) <= 2).forEach(d => {
        alerts.push({ d: daysUntilJalali(d.dueDate), title: (d.type === 'owed_to_me' ? 'طلب از ' : 'بدهی به ') + d.person, amount: d.amount || 0, act: "switchView('wallet'); setWalletSubTab('debts');" });
      });
      if (!alerts.length) { el.innerHTML = ''; return; }
      alerts.sort((a, b) => a.d - b.d);
      const whenOf = d => d < 0 ? (toFa(Math.abs(d)) + ' روز عقب') : (d === 0 ? 'امروز' : (d === 1 ? 'فردا' : (toFa(d) + ' روز دیگر')));
      const totalDueAmt = alerts.reduce((s, a) => s + (Number(a.amount) || 0), 0);
      el.innerHTML =
        '<div class="due-panel due-compact">' +
          '<div class="due-compact-head">' +
            '<span class="due-panel-title"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>سررسیدهای نزدیک<span class="due-count-badge">' + toFa(alerts.length) + '</span></span>' +
            (totalDueAmt > 0 ? '<span class="due-total-sum">' + maskAmt(fmt(totalDueAmt)) + ' <small>ت</small></span>' : '') +
          '</div>' +
          '<div class="due-strip-scroll' + (alerts.length === 1 ? ' is-single' : '') + '">' + alerts.map(a => {
            const st = a.d < 0 ? 'late' : (a.d === 0 ? 'today' : 'soon');
            if (alerts.length === 1) {
              return '<button type="button" class="due-mini-card is-single ' + st + '" onclick="' + a.act + '">' +
                '<div class="due-single-right">' +
                  '<span class="due-mini-dot" aria-hidden="true"></span>' +
                  '<div class="due-single-text">' +
                    '<span class="due-mini-title">' + escapeHtml(a.title) + '</span>' +
                    '<span class="due-single-sub">' + (a.amount > 0 ? (maskAmt(fmt(a.amount)) + ' تومان') : 'یادآور') + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="due-single-left">' +
                  '<span class="due-mini-when">' + whenOf(a.d) + '</span>' +
                  '<svg class="due-mini-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
                '</div>' +
              '</button>';
            }
            return '<button type="button" class="due-mini-card ' + st + '" onclick="' + a.act + '">' +
              '<div class="due-mini-top">' +
                '<span class="due-mini-dot" aria-hidden="true"></span>' +
                '<span class="due-mini-title">' + escapeHtml(a.title) + '</span>' +
                '<svg class="due-mini-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
              '</div>' +
              '<div class="due-mini-bot">' +
                '<span class="due-mini-when">' + whenOf(a.d) + '</span>' +
                (a.amount > 0 ? '<strong class="due-mini-amt">' + maskAmt(fmt(a.amount)) + ' <small>ت</small></strong>' : '<span class="due-mini-amt muted">یادآور</span>') +
              '</div>' +
            '</button>';
          }).join('') + '</div>' +
        '</div>';
    }
    function renderReminders() {
      renderTasksTodayFocus();
      const curM = monthKeyFromDate(todayJalali());
      linkDuplicateBillReminders();
      migrateDebtLinkedReminders();
      const allBills = getLockedBills().map(b => Object.assign({}, b, { _inf: billDueInfo(b) }))
        .sort((a, b) => (a._inf.finished - b._inf.finished) || (a._inf.paid - b._inf.paid) || (a._inf.daysLeft - b._inf.daysLeft));
      const monthlyPending = allBills.filter(b => !b._inf.paid && !b._inf.finished && !b._inf.notStarted);
      const list = getReminders();
      const pending = list.filter(r => !r.done && !remMergedIntoBill(r)).sort((a, b) => daysUntilJalali(a.dueDate) - daysUntilJalali(b.dueDate));
      const datedDebts = getDebts().filter(d => !d.settled && d.dueDate).sort((a, b) => daysUntilJalali(a.dueDate) - daysUntilJalali(b.dueDate));
      const totalOpen = monthlyPending.length + datedDebts.length + pending.length;
      const badge = document.getElementById('remCountBadge');
      if (badge) badge.textContent = totalOpen ? ('(' + toFa(totalOpen) + ')') : '';
      const box = document.getElementById('remindersList');
      if (!box) return;
      let out = '';
      // v62: نمایش سبک و خلوت اقساط در یادآورها (با ضربه روی هر قسط، به بخش برنامه‌ریزی مالی منتقل می‌شود)
      const activeBillsRem = allBills.filter(b => !b._inf.finished);
      if (activeBillsRem.length) {
        out += '<div class="tx-group-date"><span>یادآور اقساط</span><button type="button" class="mini-btn" style="color:var(--primary);" onclick="switchView(\'wallet\'); setWalletSubTab(\'plan\'); togglePlanSection(\'bills\', true);">مدیریت در برنامه‌ریزی</button></div>';
        out += '<div class="tx-group-box">' + activeBillsRem.map(b => {
          const inf = b._inf;
          const idJs = escapeHtml(b.id).replace(/'/g, "\\'");
          const col = inf.notStarted ? 'var(--primary)' : (inf.paid ? 'var(--success)' : (inf.daysLeft <= 0 ? 'var(--danger)' : (inf.daysLeft <= 3 ? 'var(--warn)' : 'var(--primary)')));
          return '<div class="row-card fintech-item tappable-row" onclick="jumpToBillInWallet(\'' + idJs + '\')">' +
            '<div class="fintech-item-top">' +
              '<div class="fintech-item-body">' +
                '<div class="fintech-item-title">' + escapeHtml(b.title) + '</div>' +
                '<div class="fintech-item-sub" style="color:' + col + ';font-weight:600;">' + escapeHtml(billDueTag(inf)) + '</div>' +
              '</div>' +
              '<div class="fintech-item-amt" style="color:' + (inf.paid ? 'var(--muted)' : 'var(--warn)') + ';">' + maskAmt(fmt(b.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';
      }
      if (datedDebts.length) {
        out += '<div class="tx-group-date"><span>قرض و دنگ تاریخ‌دار</span><span>' + toFa(datedDebts.length) + ' مورد</span></div><div class="tx-group-box">' +
          datedDebts.map(d => {
            const dl = daysUntilJalali(d.dueDate);
            const col = dl <= 0 ? 'var(--danger)' : (dl <= 3 ? 'var(--warn)' : 'var(--primary)');
            const tag = dl < 0 ? (toFa(Math.abs(dl)) + ' روز تاخیر') : (dl === 0 ? 'سررسید امروز' : (toFa(dl) + ' روز مانده'));
            const isLend = d.type === 'owed_to_me';
            const idJs = escapeHtml(d.id).replace(/'/g, "\\'");
            return '<div class="row-card fintech-item">' +
              '<div class="fintech-item-top">' +
                '<div class="fintech-item-body">' +
                  '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(debtDueTitle(d)) + '</span>' + (!isLend && d.locked ? LOCK_ICON_SVG : '') + '</div>' +
                  '<div class="fintech-item-sub">سررسید ' + toFa(d.dueDate) + '، <span style="color:' + col + ';font-weight:700;">' + tag + '</span>' + (d.card ? ('، کارت ' + escapeHtml(d.card)) : '') + '</div>' +
                '</div>' +
                '<div class="fintech-item-amt" style="color:' + (isLend ? 'var(--success)' : 'var(--warn)') + ';">' + maskAmt(fmt(d.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' +
              '</div>' +
              '<div class="fintech-item-foot">' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" style="color:var(--success);border-color:rgba(34,197,94,0.35);" onclick="settleDebt(\'' + idJs + '\'); renderReminders();">' + (isLend ? 'دریافت شد' : 'پرداخت شد') + '</button></div>' +
                '<div class="fintech-item-acts"><button type="button" class="mini-btn" onclick="clearDebtDueDate(\'' + idJs + '\')">برداشتن تاریخ</button></div>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
      }
      const calPending = pending.filter(r => r.kind === 'calendar' || (!(Number(r.amount) > 0) && !r.linkedBillId && !r.linkedDebtId));
      const finPending = pending.filter(r => !calPending.includes(r));
      const renderRemRow = r => {
        const d = daysUntilJalali(r.dueDate);
        const col = d <= 0 ? 'var(--danger)' : (d <= 3 ? 'var(--warn)' : 'var(--primary)');
        const tag = d < 0 ? (toFa(Math.abs(d)) + ' روز تاخیر') : (d === 0 ? 'امروز' : (toFa(d) + ' روز مانده'));
        const ridJs = escJsAttr(r.id);
        return '<div class="row-card fintech-item tappable-row" onclick="openRemActionSheet(\'' + ridJs + '\')">' +
          '<div class="fintech-item-top">' +
            '<div class="fintech-item-body">' +
              '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(r.title) + '</span>' + (r.locked ? LOCK_ICON_SVG : '') + '</div>' +
              '<div class="fintech-item-sub" style="color:' + col + ';font-weight:600;">' + toFa(r.dueDate) + ' • ' + tag + '</div>' +
            '</div>' +
            (r.amount > 0 ? '<div class="fintech-item-amt" style="color:var(--text);">' + maskAmt(fmt(r.amount)) + ' <span style="font-size:10px;font-weight:500;color:var(--muted);">ت</span></div>' : '') +
          '</div>' +
        '</div>';
      };
      if (calPending.length) {
        out += '<div class="tx-group-date"><span>یادآوری‌های تقویمی</span><span>' + toFa(calPending.length) + ' مورد</span></div><div class="tx-group-box">' + calPending.map(renderRemRow).join('') + '</div>';
      }
      if (finPending.length) {
        out += '<div class="tx-group-date"><span>یادآورهای مالی و سررسید</span><span>' + toFa(finPending.length) + ' مورد</span></div><div class="tx-group-box">' + finPending.map(renderRemRow).join('') + '</div>';
      }
      box.innerHTML = out;
    }


    // ==================== ۵. دستیار صوتی/متنی ۱۰۰٪ محلی، آنی (۰ms) و آفلاین ====================
    let speechRec = null, isVoiceRecording = false, aiParsedItems = [], capturedVoice = false;

    function openRemActionSheet(id) {
      const r = getReminders().find(x => x.id === id);
      if (!r) return;
      const ridJs = escJsAttr(r.id);
      const d = daysUntilJalali(r.dueDate);
      const col = d <= 0 ? 'var(--danger)' : (d <= 3 ? 'var(--warn)' : 'var(--primary)');
      document.getElementById('rasTitle').textContent = r.title || 'یادآور';
      document.getElementById('rasBody').innerHTML =
        '<div class="bcd-hero">' +
          (r.amount > 0 ? '<div class="bcd-bal">' + maskAmt(fmt(r.amount)) + ' <span style="font-size:12px;color:var(--muted);">تومان</span></div>' : '') +
          '<div class="row-sub" style="margin-top:4px;color:' + col + ';font-weight:700;">سررسید ' + toFa(r.dueDate || '') + (r.card ? (' • کارت ' + escapeHtml(r.card)) : '') + '</div>' +
        '</div>' +
        '<div class="bas-btn-stack">' +
          (r.amount > 0 ? '<button type="button" class="btn btn-primary btn-sm" onclick="closeSheet(\'remActionSheet\'); markReminderPaid(\'' + ridJs + '\', true)">پرداخت شد + ثبت خرج</button>' : '') +
          '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'remActionSheet\'); openEditReminderModal(\'' + ridJs + '\')">ویرایش یادآور</button>' +
          '<button type="button" class="btn btn-soft btn-sm" onclick="closeSheet(\'remActionSheet\'); markReminderPaid(\'' + ridJs + '\', false)">تیک انجام شد</button>' +
          '<button type="button" class="btn btn-danger-soft btn-sm" onclick="closeSheet(\'remActionSheet\'); deleteReminder(\'' + ridJs + '\')">حذف یادآور</button>' +
        '</div>';
      openSheet('remActionSheet');
    }

    // ==================== v63: جستجوی سراسری (Global Search) با Debounce ====================
    let __gsTimer = null;
    function openGlobalSearchSheet() {
      const inp = document.getElementById('globalSearchInput');
      if (inp) inp.value = '';
      const box = document.getElementById('globalSearchResults');
      if (box) box.innerHTML = '<div class="empty-state" style="padding:18px;">عبارتی بنویس تا در تراکنش‌ها، کارها، کارفرماها، اقساط و اشتراک‌ها جستجو شود.</div>';
      openSheet('globalSearchSheet');
      setTimeout(() => { if (inp) inp.focus(); }, 120);
    }
    function scheduleGlobalSearch() {
      if (__gsTimer) clearTimeout(__gsTimer);
      __gsTimer = setTimeout(runGlobalSearch, 140);
    }
    function runGlobalSearch() {
      const q = normFa((document.getElementById('globalSearchInput') || {}).value || '').trim();
      const box = document.getElementById('globalSearchResults');
      if (!box) return;
      if (q.length < 2) {
        box.innerHTML = '<div class="empty-state" style="padding:16px;">حداقل ۲ حرف وارد کن.</div>';
        return;
      }
      let out = '';
      const clHits = (state.clients || []).filter(c => normFa(c.name).includes(q)).slice(0, 6);
      if (clHits.length) {
        out += '<div class="gs-sec">کارفرماها (' + toFa(clHits.length) + ')</div><div class="tx-group-box">' + clHits.map(c =>
          '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'globalSearchSheet\'); openClientDetail(\'' + escJsAttr(c.id) + '\')">' +
            '<div class="fintech-item-top"><div class="fintech-item-title">' + escapeHtml(c.name) + '</div><div class="fintech-item-amt">' + maskAmt(fmt(c.balance)) + ' ت</div></div>' +
          '</div>'
        ).join('') + '</div>';
      }
      const billHits = getLockedBills().filter(b => normFa(b.title + ' ' + b.card).includes(q)).slice(0, 6);
      if (billHits.length) {
        out += '<div class="gs-sec">اقساط (' + toFa(billHits.length) + ')</div><div class="tx-group-box">' + billHits.map(b =>
          '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'globalSearchSheet\'); openBillActionSheet(\'' + escJsAttr(b.id) + '\')">' +
            '<div class="fintech-item-top"><div class="fintech-item-title">' + escapeHtml(b.title) + '</div><div class="fintech-item-amt" style="color:var(--warn);">' + maskAmt(fmt(b.amount)) + ' ت</div></div>' +
          '</div>'
        ).join('') + '</div>';
      }
      const wHits = (state.workItems || []).filter(w => normFa(w.title + ' ' + w.client + ' ' + w.notes).includes(q)).slice(0, 8);
      if (wHits.length) {
        out += '<div class="gs-sec">کارها (' + toFa(wHits.length) + ')</div><div class="tx-group-box">' + wHits.map(w =>
          '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'globalSearchSheet\'); openEditWork(\'' + escJsAttr(w.id) + '\')">' +
            '<div class="fintech-item-top"><div class="fintech-item-body"><div class="fintech-item-title">' + escapeHtml(w.title) + '</div><div class="fintech-item-sub">' + escapeHtml(w.client) + ' • ' + escapeHtml(w.status) + '</div></div><div class="fintech-item-amt">' + maskAmt(fmt(w.amount)) + ' ت</div></div>' +
          '</div>'
        ).join('') + '</div>';
      }
      const txHits = (state.transactions || []).filter(t => normFa((t.notes || '') + ' ' + (t.category || '') + ' ' + (t.fromAccount || '') + ' ' + (t.toAccount || '')).includes(q))
        .sort((x, y) => String(y.date || '').localeCompare(String(x.date || ''))).slice(0, 10);
      if (txHits.length) {
        out += '<div class="gs-sec">تراکنش‌ها (' + toFa(txHits.length) + ')</div><div class="tx-group-box">' + txHits.map(t =>
          '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'globalSearchSheet\'); openEditTx(\'' + escJsAttr(t.id) + '\')">' +
            '<div class="fintech-item-top"><div class="fintech-item-body"><div class="fintech-item-title">' + escapeHtml(t.notes || t.category || t.type) + '</div><div class="fintech-item-sub">' + toFa(t.date || '') + ' • ' + escapeHtml(t.fromAccount || t.toAccount || '') + '</div></div><div class="fintech-item-amt">' + maskAmt(fmt(t.amount)) + ' ت</div></div>' +
          '</div>'
        ).join('') + '</div>';
      }
      const subHits = getSubs().filter(s => normFa(s.title).includes(q)).slice(0, 5);
      if (subHits.length) {
        out += '<div class="gs-sec">اشتراک‌ها (' + toFa(subHits.length) + ')</div><div class="tx-group-box">' + subHits.map(s =>
          '<div class="row-card fintech-item tappable-row" onclick="closeSheet(\'globalSearchSheet\'); switchView(\'wallet\'); setWalletSubTab(\'subs\');">' +
            '<div class="fintech-item-top"><div class="fintech-item-title">' + escapeHtml(s.title) + '</div><div class="fintech-item-amt">' + maskAmt(fmt(subAmountToToman(s))) + ' ت</div></div>' +
          '</div>'
        ).join('') + '</div>';
      }
      box.innerHTML = out || '<div class="empty-state" style="padding:18px;">موردی با این عبارت پیدا نشد.</div>';
    }

    // ==================== v63: خروجی تصویر خلاصه ماهانه (PNG) ====================
    async function exportMonthlySummaryCard() {
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
      const m = monthKeyFromDate(todayJalali());
      const txs = (state.transactions || []).filter(t => monthKeyFromDate(t.date) === m);
      const inc = realIncomeOf(txs);
      const exp = txs.filter(t => t.type === 'هزینه').reduce((s, t) => s + (Number(t.amount) || 0), 0);
      const net = inc - exp;
      const cats = {};
      txs.filter(t => t.type === 'هزینه').forEach(t => { const c = t.category || 'سایر'; cats[c] = (cats[c] || 0) + (Number(t.amount) || 0); });
      const topCats = Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 4);
      const cv = document.createElement('canvas');
      cv.width = 1080; cv.height = 1080;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#10141C'; ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = '#171C26'; ctx.fillRect(54, 54, 972, 230);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2; ctx.strokeRect(54, 54, 972, 230);
      ctx.direction = 'rtl'; ctx.textAlign = 'right';
      ctx.fillStyle = '#F8FAFC'; ctx.font = '800 44px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('خلاصه مالی ' + formatMonthLabel(m), 980, 138);
      ctx.fillStyle = '#94A3B8'; ctx.font = '600 24px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('گزارش ماهانه جیب • ' + toFa(todayJalali()), 980, 195);
      const drawStat = (lbl, val, col, y) => {
        ctx.fillStyle = '#171C26'; ctx.fillRect(54, y, 972, 118);
        ctx.fillStyle = '#94A3B8'; ctx.font = '600 26px Vazirmatn, Tahoma, sans-serif';
        ctx.fillText(lbl, 980, y + 48);
        ctx.fillStyle = col; ctx.font = '800 38px Vazirmatn, Tahoma, sans-serif';
        ctx.fillText(val + ' تومان', 980, y + 98);
      };
      drawStat('جمع درآمد این ماه', fmt(inc), '#34D399', 320);
      drawStat('جمع هزینه‌های این ماه', fmt(exp), '#F87171', 456);
      drawStat('پس‌انداز خالص ماه', fmtSigned(net), net >= 0 ? '#3B82F6' : '#F87171', 592);
      ctx.fillStyle = '#94A3B8'; ctx.font = '600 26px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText('بیشترین دسته‌های هزینه', 980, 765);
      topCats.forEach(([k, v], i) => {
        const y = 815 + i * 56;
        ctx.fillStyle = '#F8FAFC'; ctx.font = '600 25px Vazirmatn, Tahoma, sans-serif';
        ctx.fillText(toFa(i + 1) + '. ' + k + ' — ' + fmt(v) + ' تومان', 980, y);
      });
      const fileName = 'Jib-Summary-' + m.replace('/', '-') + '.png';
      try {
        const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
        if (blob && typeof File !== 'undefined' && typeof navigator !== 'undefined' && navigator.share) {
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: 'خلاصه مالی ' + formatMonthLabel(m) });
            showToast('تصویر خلاصه ماه آماده اشتراک‌گذاری شد');
            return;
          }
        }
        const url = blob ? URL.createObjectURL(blob) : cv.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = url; a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (blob && url.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(url), 4000);
        showToast('تصویر خلاصه ماه ذخیره شد');
      } catch (e) {
        if (e && e.name === 'AbortError') return;
        showToast('خطا در ساخت تصویر خلاصه ماه');
      }
    }

    function openAiVoiceSheet(fromFab) {
      aiParsedItems = [];
      document.getElementById('aiInputText').value = '';
      document.getElementById('aiPreviewWrap').style.display = 'none';
      const _qb = document.getElementById('aiQaAnswer'); if (_qb) _qb.style.display = 'none';
      document.getElementById('aiPreviewList').innerHTML = '';
      document.getElementById('aiMicStatus').textContent = 'روی میکروفون بزن یا طبیعی بنویس';
      const _aiPhs = [
        'طبیعی بگو یا بنویس؛ مثلاً: ۵۰۰ تومن ناهار از بلو',
        'مثلاً: ۲ میلیون به علی قرض دادم بابت سفر',
        'مثلاً: سقف خرج خوراک رو بذار ۶ میلیون، یا وضعیتم چطوره؟'
      ];
      const _aiInpEl = document.getElementById('aiInputText');
      if (_aiInpEl) _aiInpEl.placeholder = _aiPhs[Math.floor(Math.random() * _aiPhs.length)];
      openSheet('aiVoiceSheet');
      if (fromFab && isVoiceAutoStartEnabled() && typeof toggleVoiceRec === 'function') {
        try { if (!aiIsRecording) toggleVoiceRec(); } catch (e) {}
      }
      if (window.innerWidth >= 1024) {
        setTimeout(() => { const inp = document.getElementById('aiInputText'); if (inp) inp.focus(); }, 80);
      }
    }
    function setAiExample(txt) {
      document.getElementById('aiInputText').value = txt;
      runAiParse();
    }
    function stopVoiceRec(keepStatus) {
      if (speechRec && isVoiceRecording) {
        try { speechRec.stop(); } catch (e) {}
      }
      isVoiceRecording = false;
      const btn = document.getElementById('aiMicBtn');
      if (btn) btn.classList.remove('recording');
      if (!keepStatus) {
        const st = document.getElementById('aiMicStatus');
        if (st) st.textContent = 'روی میکروفون بزن یا دستور بنویس';
      }
    }
    function fallbackToKeyboardMic(msg) {
      stopVoiceRec(true);
      const st = document.getElementById('aiMicStatus');
      if (st) st.textContent = msg;
      const ta = document.getElementById('aiInputText');
      if (ta) ta.focus();
      showToast('از میکروفون روی کیبورد گوشی استفاده کن');
    }
    function toggleVoiceRec() {
      if (isVoiceRecording) { stopVoiceRec(); return; }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        fallbackToKeyboardMic('این محیط (WebView) میکروفون مستقیم ندارد؛ از آیکون میکروفون روی کیبورد گوشی استفاده کن');
        return;
      }
      try {
        speechRec = new SR();
        speechRec.lang = 'fa-IR';
        speechRec.interimResults = true;
        speechRec.continuous = false;
        speechRec.maxAlternatives = 1;
        capturedVoice = false;
        let started = false;
        const baseText = document.getElementById('aiInputText').value.trim();
        const watchdog = setTimeout(() => {
          if (!started) {
            fallbackToKeyboardMic('میکروفون مستقیم پاسخ نداد؛ از میکروفون روی کیبورد گوشی استفاده کن');
          }
        }, 4500);
        const markStarted = () => {
          if (started) return;
          started = true;
          clearTimeout(watchdog);
          isVoiceRecording = true;
          const b = document.getElementById('aiMicBtn'); if (b) b.classList.add('recording');
          const st = document.getElementById('aiMicStatus'); if (st) st.textContent = 'در حال گوش دادن... صحبت کن';
        };
        speechRec.onstart = markStarted;
        speechRec.onaudiostart = markStarted;
        speechRec.onspeechstart = markStarted;
        speechRec.onresult = (ev) => {
          markStarted();
          let finalTr = '', interimTr = '';
          for (let i = 0; i < ev.results.length; i++) {
            const seg = (ev.results[i][0] && ev.results[i][0].transcript) ? ev.results[i][0].transcript : '';
            if (ev.results[i].isFinal) finalTr += seg + ' ';
            else interimTr += seg;
          }
          const combined = (finalTr + interimTr).replace(/\s+/g, ' ').trim();
          if (combined) capturedVoice = true;
          document.getElementById('aiInputText').value = (baseText ? baseText + ' ' : '') + combined;
        };
        speechRec.onerror = (ev) => {
          started = true;
          clearTimeout(watchdog);
          const err = (ev && ev.error) || '';
          if (err === 'no-speech' || err === 'aborted') {
            stopVoiceRec(true);
            const st = document.getElementById('aiMicStatus');
            if (st) st.textContent = 'صدایی شنیده نشد؛ دوباره روی میکروفون بزن و صحبت کن';
            return;
          }
          fallbackToKeyboardMic('میکروفون مستقیم در دسترس نیست (' + (err || 'بسته') + ')؛ از میکروفون کیبورد گوشی استفاده کن');
        };
        speechRec.onend = () => {
          clearTimeout(watchdog);
          stopVoiceRec();
          const curTxt = document.getElementById('aiInputText').value.trim();
          if (capturedVoice && curTxt.length > 2) {
            runAiParse();
          } else if (started && curTxt) {
            document.getElementById('aiMicStatus').textContent = 'ضبط تمام شد؛ دکمه «اجرا» را بزن';
          }
        };
        speechRec.start();
      } catch (e) {
        fallbackToKeyboardMic('امکان باز کردن میکروفون نبود؛ از میکروفون کیبورد گوشی استفاده کن');
      }
    }

    let _liveVoiceTimer = null;
    function scheduleLiveVoiceParse() {
      __lastVoiceParsedRaw = '';
      if (_liveVoiceTimer) clearTimeout(_liveVoiceTimer);
      const val = document.getElementById('aiInputText').value.trim();
      if (val.length < 4) { document.getElementById('aiPreviewWrap').style.display = 'none'; return; }
      _liveVoiceTimer = setTimeout(() => { runAiParse(true); }, 240);
    }

    function normalizeColloquialNums(txt) {
      let s = ' ' + normFa(txt).replace(/,/g, '').replace(/٬/g, '') + ' ';
      s = s.replace(/(\d+)\s*[/٫]\s*(\d+)(?=\s*(?:میلیون|ملیون|هزار|تومن|تومان|تون))/g, '$1.$2');
      // اختصار محاوره‌ای: «۲م» / «۲ م» = ۲ میلیون ، «۵۰۰ت» = ۵۰۰ تومن
      s = s.replace(/(\d+(?:\.\d+)?)\s*م(?=\s|$)/g, '$1 میلیون ').replace(/(\d+(?:\.\d+)?)\s*ت(?=\s|$)/g, '$1 تومن ');
      // تبدیل اعداد حروفی رایج فارسی محاوره‌ای به عدد
      const tens = [
        ['بیست\\s*و\\s*پنج', '25'], ['بیست\\s*و\\s*چهار', '24'], ['بیست\\s*و\\s*سه', '23'], ['بیست\\s*و\\s*دو', '22'], ['بیست\\s*و\\s*یک', '21'],
        ['سی\\s*و\\s*پنج', '35'], ['چهل\\s*و\\s*پنج', '45'], ['پنجاه\\s*و\\s*پنج', '55'],
        ['پانزده|پونزده', '15'], ['شانزده|شونزده', '16'], ['هفده', '17'], ['هجده', '18'], ['نوزده', '19'],
        ['یازده', '11'], ['دوازده', '12'], ['سیزده', '13'], ['چهارده', '14'],
        ['بیست', '20'], ['سی', '30'], ['چهل', '40'], ['پنجاه', '50'], ['شصت', '60'], ['هفتاد', '70'], ['هشتاد', '80'], ['نود', '90'],
        ['نهصد|نوصد', '900'], ['هشتصد', '800'], ['هفتصد', '700'], ['ششصد|شیشصد', '600'], ['پانصد|پونصد', '500'],
        ['چهارصد|چارصد', '400'], ['سیصد', '300'], ['دویست', '200'], ['صد', '100'],
        ['ده', '10'], ['نه', '9'], ['هشت', '8'], ['هفت', '7'], ['شش|شیش', '6'], ['پنج', '5'], ['چهار|چار', '4'], ['سه', '3'], ['دو', '2'], ['یک|یه', '1']
      ];
      s = s
        .replace(/(?:یک|یه)\s*میلیون\s*و\s*نیم|(?:یک|یه)\s*و\s*نیم\s*میلیون/g, ' 1500000 تومان ')
        .replace(/دو\s*میلیون\s*و\s*نیم|دو\s*و\s*نیم\s*میلیون/g, ' 2500000 تومان ')
        .replace(/سه\s*میلیون\s*و\s*نیم|سه\s*و\s*نیم\s*میلیون/g, ' 3500000 تومان ')
        .replace(/چهار\s*میلیون\s*و\s*نیم|چهار\s*و\s*نیم\s*میلیون/g, ' 4500000 تومان ')
        .replace(/نیم\s*میلیون/g, ' 500000 تومان ');
      for (const [pat, rep] of tens) {
        s = s.replace(new RegExp('(?:^|\\s)(?:' + pat + ')(?=\\s+(?:میلیون|ملیون|هزار|تومن|تومان|تون|و\\s))', 'g'), ' ' + rep);
      }
      // بخش دوم مبلغ ترکیبی بدون واحد: «دو میلیون و پونصد» ، «یک میلیون و دویست»
      for (const [pat, rep] of tens) {
        s = s.replace(new RegExp('((?:میلیون|ملیون)\\s*و\\s*)(?:' + pat + ')(?=\\s|$)', 'g'), '$1' + rep + ' ');
      }
      s = s.replace(/\b([1-9]00)\s+و\s+(\d{1,2})\b/g, (_, h, t) => String(parseInt(h, 10) + parseInt(t, 10)));
      return s;
    }

    function extractPersianAmount(txt) {
      const s = normalizeColloquialNums(txt);
      // مبالغ ترکیبی مثل "۲ میلیون و ۵۰۰ هزار" یا "۱۰ میلیون و ۵۰۰"
      const mComp = s.match(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(\d+(?:\.\d+)?)\s*(?:هزار|تومن|تومان|تون)?/);
      if (mComp) {
        const sub = parseFloat(mComp[2]);
        return Math.round(parseFloat(mComp[1]) * 1000000 + (sub < 1000 ? sub * 1000 : sub));
      }
      // "۲ و ۵۰۰" یا "۱ و ۲۰۰" در بافت میلیون
      const mMil = s.match(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)/);
      if (mMil) return Math.round(parseFloat(mMil[1]) * 1000000);
      const mHaz = s.match(/(\d+(?:\.\d+)?)\s*(?:هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)/);
      if (mHaz) {
        const val = parseFloat(mHaz[1]);
        if (mHaz[0].includes('هزار')) return Math.round(val * 1000);
        return val < 5000 ? Math.round(val * 1000) : Math.round(val);
      }
      const mNum = s.match(/\b(\d{4,9})\b/);
      if (mNum) return parseInt(mNum[1], 10);
      // عدد ۱ تا ۳ رقمی بدون واحد = هزار تومان («۵۰۰ از بلو ناهار») — به‌جز تعداد، روز، ساعت و تاریخ
      const cands = [];
      const reB = /(^|[^\d\/.])(\d{1,3})(?![\d\/.])(?!\s*(?:تا|عدد|روز|ماه|نفر|ساعت|دقیقه|ریلز|ویدیو|کلیپ|قسط|بار|سال|درصد|٪))/g;
      let mb;
      while ((mb = reB.exec(s))) {
        const before = s.slice(Math.max(0, mb.index - 8), mb.index + mb[1].length);
        if (/(?:روز|ساعت|تاریخ)\s*$/.test(before)) continue;
        const v = parseInt(mb[2], 10);
        if (v >= 5) cands.push(v);
      }
      return cands.length ? Math.max(...cands) * 1000 : 0;
    }

    function shiftJalaliDate(baseStr, deltaDays) {
      const p = parseJalaliParts(baseStr);
      if (!p) return todayJalali();
      const [gy, gm, gd] = jalaliToGregorian(p[0], p[1], p[2]);
      const dt = new Date(gy, gm - 1, gd + deltaDays);
      const res = gregorianToJalali(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
      if (Array.isArray(res)) return res[0] + '/' + String(res[1]).padStart(2, '0') + '/' + String(res[2]).padStart(2, '0');
      return String(res || todayJalali());
    }

    function detectVoiceDate(txt) {
      const s = toEn(normFa(txt || ''));
      const todayStr = todayJalali();
      if (s.includes('پریروز')) return shiftJalaliDate(todayStr, -2);
      if (s.includes('دیروز')) return shiftJalaliDate(todayStr, -1);
      if (s.includes('پس‌فردا') || s.includes('پس فردا')) return shiftJalaliDate(todayStr, 2);
      if (s.includes('فردا')) return shiftJalaliDate(todayStr, 1);
      const relFut = s.match(/(\d{1,3})\s*روز\s*(?:دیگر|دیگه|بعد)/);
      if (relFut) return shiftJalaliDate(todayStr, parseInt(relFut[1], 10) || 1);
      const relPast = s.match(/(\d{1,3})\s*روز\s*(?:پیش|قبل)/);
      if (relPast) return shiftJalaliDate(todayStr, -(parseInt(relPast[1], 10) || 1));
      if (/(?:هفته\s*(?:بعد|آینده|دیگه|دیگر))/.test(s)) return shiftJalaliDate(todayStr, 7);
      const fullM = s.match(/(1[34]\d{2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);
      if (fullM) return fullM[1] + '/' + String(fullM[2]).padStart(2, '0') + '/' + String(fullM[3]).padStart(2, '0');
      const mNames = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
      const ordMap = { 'یکم': 1, 'اول': 1, 'دوم': 2, 'سوم': 3, 'چهارم': 4, 'پنجم': 5, 'ششم': 6, 'هفتم': 7, 'هشتم': 8, 'نهم': 9, 'دهم': 10, 'یازدهم': 11, 'دوازدهم': 12, 'سیزدهم': 13, 'چهاردهم': 14, 'پانزدهم': 15, 'شانزدهم': 16, 'هفدهم': 17, 'هجدهم': 18, 'نوزدهم': 19, 'بیستم': 20, 'بیست و یکم': 21, 'بیست و دوم': 22, 'بیست و سوم': 23, 'بیست و چهارم': 24, 'بیست و پنجم': 25, 'بیست و ششم': 26, 'بیست و هفتم': 27, 'بیست و هشتم': 28, 'بیست و نهم': 29, 'سی‌ام': 30, 'سی ام': 30 };
      const tp = parseJalaliParts(todayStr) || [1405, 9, 1];
      for (let i = 0; i < mNames.length; i++) {
        const reNum = new RegExp('(\\d{1,2})\\s*' + mNames[i]);
        const mm = s.match(reNum);
        let dayNum = mm ? parseInt(mm[1], 10) : 0;
        if (!dayNum) {
          for (const [w, num] of Object.entries(ordMap)) {
            if (s.includes(w + ' ' + mNames[i])) { dayNum = num; break; }
          }
        }
        if (dayNum >= 1 && dayNum <= 31) {
          const jm = i + 1;
          const jy = (jm < tp[1] && (tp[1] - jm) >= 6) ? (tp[0] + 1) : tp[0];
          return jy + '/' + String(jm).padStart(2, '0') + '/' + String(dayNum).padStart(2, '0');
        }
      }
      return todayStr;
    }
    const LAST_VOICE_TX_KEY = 'cutkif_last_voice_tx_v1';
    function getLastTrackedTx() {
      let id = '';
      try { id = localStorage.getItem(LAST_VOICE_TX_KEY) || ''; } catch (e) {}
      if (id) {
        const found = state.transactions.find(t => t.id === id);
        if (found) return found;
      }
      return state.transactions[0] || null;
    }
    function setLastTrackedTxId(id) {
      if (!id) return;
      try { localStorage.setItem(LAST_VOICE_TX_KEY, id); } catch (e) {}
    }
    function runVoiceQaAction(code) {
      closeSheet('aiVoiceSheet');
      if (code === 'openCal') { openMiniCalSheet(); }
      else if (code.startsWith('openCal:')) {
        const parts = parseJalaliParts(code.slice(8));
        if (parts) { mcalYear = parts[0]; mcalMonth = parts[1]; mcalSelectedDay = parts[2]; renderMiniCal(); openSheet('miniCalSheet'); }
        else openMiniCalSheet();
      }
      else if (code.startsWith('copyCard:')) { copyText(code.slice(9), 'شماره کارت کپی شد'); }
      else if (code === 'openReminders') { switchView('tasks'); setTasksSubTab('reminders'); }
      else if (code === 'openTasks') { switchView('tasks'); }
      else if (code === 'openClients') { switchView('clients'); }
      else if (code === 'openSubs') { switchView('wallet'); setWalletSubTab('subs'); }
      else if (code === 'openPlan') { switchView('wallet'); setWalletSubTab('plan'); }
      if (code.startsWith('openTrip:')) {
        const tid = code.slice(9);
        closeSheet('aiVoiceSheet');
        setDebtsSubTab('trips');
        switchView('wallet');
        setWalletSubTab('plan');
        openTripDetail(tid);
        return;
      }
      else if (code === 'openReport') { switchView('wallet'); setWalletSubTab('report'); }
      else if (code.startsWith('cat:')) { switchView('wallet'); setTxFilterCategory(code.slice(4)); }
      else if (code.startsWith('client:')) { switchView('clients'); openClientDetail(code.slice(7)); }
      else if (code.startsWith('calcTx:')) {
        const parts = code.split(':');
        const mode = parts[1] === 'income' ? 'درآمد' : 'هزینه';
        const val = Math.max(0, Math.round(Number(parts[2]) || 0));
        openActionForm('tx');
        setTxType(mode);
        if (val > 0) { setMoneyInput('txAmount', val); if (typeof updateTxAmountWords === 'function') updateTxAmountWords(); }
      }
      else if (code.startsWith('calcTransfer:')) {
        const val = Math.max(0, Math.round(Number(code.slice(13)) || 0));
        openActionForm('transfer');
        if (val > 0) setMoneyInput('trAmount', val);
      }
      else if (code.startsWith('calcReminder:')) {
        const val = Math.max(0, Math.round(Number(code.slice(13)) || 0));
        openReminderModal('fin', todayJalali());
        if (val > 0) setMoneyInput('remAmount', val);
      }
      else if (code.startsWith('calcDebt:')) {
        const val = Math.max(0, Math.round(Number(code.slice(9)) || 0));
        openDebtModal();
        if (val > 0) setMoneyInput('debtAmount', val);
      }
      else if (code.startsWith('copyAmt:')) {
        const val = code.slice(8);
        copyText(val, 'مبلغ ' + fmt(Number(val) || 0) + ' تومان کپی شد');
      }
      else if (code.startsWith('execPartialBill:')) {
        const parts = code.split(':');
        const bid = parts[1];
        const paidAmt = Math.max(0, Math.round(Number(parts[2]) || 0));
        const selEl = document.getElementById('vcCardPick');
        const cardName = (selEl && selEl.value) ? selEl.value : decodeURIComponent(parts[3] || '');
        const bills = getLockedBills();
        const prevBillsSnap = JSON.parse(JSON.stringify(bills));
        const b = bills.find(x => x.id === bid);
        if (b && paidAmt > 0) {
          const ym = (parts[4] && /^1[34]\d{2}\/\d{2}$/.test(decodeURIComponent(parts[4]))) ? decodeURIComponent(parts[4]) : monthKeyFromDate(todayJalali());
          const prevPaid = billPaidPartialForMonth(b, ym);
          const fullAmt = Number(b.amount) || 0;
          const totalPaid = prevPaid + paidAmt;
          const rem = Math.max(0, fullAmt - totalPaid);
          const useCard = cardName || b.card || ((getOrderedCards(state.accounts.filter(a => !a.archived))[0] || {}).name || 'بلو');
          const txId = genId('tx');
          const prevQLen = offlineQueue.length;
          enqueueOp('addTransaction', {
            id: txId, date: todayJalali(), type: 'هزینه',
            category: 'قسط و قبض', amount: paidAmt,
            fromAccount: useCard, toAccount: '',
            notes: (rem === 0 ? 'تسویه قسط ' : 'پرداخت جزئی قسط ') + (b.title || '') + (rem > 0 ? (' (مانده: ' + fmt(rem) + ' ت)') : '')
          }, '');
          if (rem === 0) {
            if (!b.paidMonths || typeof b.paidMonths !== 'object') b.paidMonths = {};
            b.paidMonths[ym] = txId;
            if (b.partialPaid && typeof b.partialPaid === 'object') delete b.partialPaid[ym];
          } else {
            if (!b.partialPaid || typeof b.partialPaid !== 'object') b.partialPaid = {};
            b.partialPaid[ym] = totalPaid;
          }
          saveLockedBills(bills);
          renderAll();
          const msg = rem === 0
            ? ('قسط «' + b.title + '» تسویه شد')
            : (fmt(paidAmt) + ' ت از «' + b.title + '» کسر شد • مانده: ' + fmt(rem) + ' ت');
          showUndoToast(msg, () => {
            saveLockedBills(prevBillsSnap);
            _revertEnqueuedTx(txId);
            showToast('پرداخت جزئی قسط لغو شد');
          });
        }
      }
      else if (code.startsWith('execPartialClient:')) {
        const parts = code.split(':');
        const cid = parts[1];
        const payAmt = Math.max(0, Math.round(Number(parts[2]) || 0));
        const selEl = document.getElementById('vcCardPick');
        const cardName = (selEl && selEl.value) ? selEl.value : decodeURIComponent(parts[3] || '');
        const client = (state.clients || []).find(c => c.id === cid);
        if (client && payAmt > 0) {
          const prevBal = Number(client.balance) || 0;
          const newBal = Math.max(0, prevBal - payAmt);
          const useCard = cardName || ((getOrderedCards(state.accounts.filter(a => !a.archived))[0] || {}).name || 'بلو');
          const payId = genId('pay');
          enqueueOp('addPayment', {
            id: payId, date: todayJalali(), client: client.name,
            linkedTxId: genId('tx'), amount: payAmt, toAccount: useCard,
            notes: newBal > 0 ? ('دریافتی جزئی (مانده: ' + fmt(newBal) + ' ت)') : 'تسویه کامل'
          }, '');
          renderAll();
          showUndoToast(fmt(payAmt) + ' ت از «' + client.name + '» ثبت شد • مانده: ' + fmt(newBal) + ' ت', () => {
            _revertEnqueuedPayment(payId);
            showToast('دریافتی کارفرما لغو شد');
          });
        }
      }
      else if (code.startsWith('execPartialPersonDebt:')) {
        const parts = code.split(':');
        const pk = decodeURIComponent(parts[1] || '');
        const payAmt = Number(parts[2]) || 0;
        const card = decodeURIComponent(parts[3] || '') || resolveActiveCardName('');
        if (pk && payAmt > 0) {
          applyPersonDebtSettlement(pk, payAmt, todayJalali(), card);
          closeSheet('aiVoiceSheet');
        }
      } else if (code.startsWith('execPartialDebt:')) {
        const parts = code.split(':');
        const did = parts[1];
        const payAmt = Math.max(0, Math.round(Number(parts[2]) || 0));
        const selEl = document.getElementById('vcCardPick');
        const cardName = (selEl && selEl.value) ? selEl.value : decodeURIComponent(parts[3] || '');
        const debts = getDebts();
        const prevDebtsSnap = JSON.parse(JSON.stringify(debts));
        const d = debts.find(x => x.id === did);
        if (d && payAmt > 0) {
          const prevAmt = Number(d.amount) || 0;
          const rem = Math.max(0, prevAmt - payAmt);
          const isOwedToMe = d.type === 'owed_to_me';
          const useCard = cardName || d.card || ((getOrderedCards(state.accounts.filter(a => !a.archived))[0] || {}).name || 'بلو');
          const txId = genId('tx');
          enqueueOp('addTransaction', {
            id: txId, date: todayJalali(),
            type: isOwedToMe ? 'درآمد' : 'هزینه',
            category: isOwedToMe ? 'بازگشت قرض' : 'پرداخت قرض',
            amount: payAmt,
            fromAccount: isOwedToMe ? '' : useCard,
            toAccount: isOwedToMe ? useCard : '',
            notes: (isOwedToMe ? 'دریافت جزئی طلب از ' : 'پرداخت جزئی بدهی به ') + (d.person || '') + (rem > 0 ? (' (مانده: ' + fmt(rem) + ' ت)') : ' (تسویه)')
          }, '');
          if (rem === 0) {
            d.settled = true;
            d.settledDate = todayJalali();
          } else {
            d.amount = rem;
          }
          saveDebts(debts);
          renderAll();
          const msg = rem === 0
            ? ('حساب با «' + d.person + '» تسویه شد')
            : (fmt(payAmt) + ' ت ثبت شد • مانده با «' + d.person + '»: ' + fmt(rem) + ' ت');
          showUndoToast(msg, () => {
            saveDebts(prevDebtsSnap);
            _revertEnqueuedTx(txId);
            showToast('ثبت قرض/طلب لغو شد');
          });
        }
      }
      else if (code === 'openOvertime') {
        closeSheet('aiVoiceSheet');
        openOvertimeSheet(null, true);
      }
      else if (code === 'openSalarySettings') {
        closeSheet('aiVoiceSheet');
        openSheet('settingsSheet');
        if (typeof setSettingsTab === 'function') setSettingsTab('salary');
      }
      else if (code.startsWith('execOvertime:')) {
        const parts = code.split(':');
        const hrs = Math.round((Number(parts[1]) || 0) * 100) / 100;
        const title = decodeURIComponent(parts[2] || '') || 'اضافه‌کاری';
        const otDate = decodeURIComponent(parts[3] || '') || todayJalali();
        const tRange = decodeURIComponent(parts[4] || '');
        if (hrs > 0) {
          const list = getOvertimeLogs();
          const prevSnap = JSON.parse(JSON.stringify(list));
          list.unshift({ id: genId('ot'), date: otDate, title, hours: hrs, timeRange: tRange });
          saveOvertimeLogs(list);
          const st = getOvertimeMonthStats(monthKeyFromDate(otDate));
          showUndoToast(formatHoursFa(hrs) + ' «' + title + '» ثبت شد • جمع ماه: ' + formatHoursFa(st.hours), () => {
            saveOvertimeLogs(prevSnap);
            showToast('ثبت اضافه‌کاری لغو شد');
          });
        }
      }
      else if (code.startsWith('execGoalCreate:')) {
        try {
          const p = JSON.parse(decodeURIComponent(code.slice('execGoalCreate:'.length)));
          if (p && p.t && Number(p.tgt) > 0) {
            const goals = getGoals();
            const prevGoalsSnap = JSON.parse(JSON.stringify(goals));
            const newId = genId('gl');
            const obj = {
              id: newId,
              title: p.t,
              target: Math.round(Number(p.tgt)),
              card: p.c || resolveActiveCardName(''),
              mode: p.m === 'box' ? 'box' : 'card',
              savedAmount: Math.max(0, Math.round(Number(p.sv) || 0)),
              locked: !!p.lk,
              lockBasis: p.m === 'box' ? 'saved' : (p.lb || 'target'),
              lockAmount: (p.lk && p.m !== 'box' && p.lb === 'saved') ? Math.min(Math.round(Number(p.tgt)), Math.max(0, Math.round(Number(p.la) || Number(p.sv) || 0))) : 0
            };
            goals.push(obj);
            window.__lastVoiceGoalId = newId;
            saveGoals(goals);
            renderAll();
            const msg = obj.savedAmount > 0
              ? ('هدف «' + obj.title + '» ساخته و ' + fmt(obj.savedAmount) + ' ت قفل شد')
              : ('هدف «' + obj.title + '» (' + (obj.mode === 'box' ? 'باکس بلوبانک' : obj.card) + ') ثبت شد');
            showUndoToast(msg, () => {
              saveGoals(prevGoalsSnap);
              if (window.__lastVoiceGoalId === newId) window.__lastVoiceGoalId = '';
              renderAll();
              showToast('ساخت هدف لغو شد');
            });
          }
        } catch (e) {}
      }
      else if (code.startsWith('execGoalDeposit:')) {
        const parts = code.split(':');
        const gid = parts[1];
        const addAmt = Math.max(0, Math.round(Number(parts[2]) || 0));
        const lockFlag = parts[3] === '1';
        const lockCard = parts[4] ? decodeURIComponent(parts[4]) : '';
        const goals = getGoals();
        const prevGoalsSnap = JSON.parse(JSON.stringify(goals));
        const g = goals.find(x => x.id === gid);
        if (g && addAmt > 0) {
          g.savedAmount = (Number(g.savedAmount) || 0) + addAmt;
          if (lockCard) g.card = lockCard;
          if (lockFlag) {
            g.locked = true;
            g.lockBasis = 'saved';
            if (g.mode !== 'box') {
              g.lockAmount = Math.min(Number(g.target) || g.savedAmount, g.savedAmount);
            }
          }
          window.__lastVoiceGoalId = g.id;
          saveGoals(goals);
          renderAll();
          const rem = Math.max(0, (Number(g.target) || 0) - g.savedAmount);
          showUndoToast(
            fmt(addAmt) + ' ت ' + (lockFlag ? 'از کارت قفل و به ' : 'به ') + 'هدف «' + g.title + '» اضافه شد' + (rem > 0 ? (' • مانده: ' + fmt(rem) + ' ت') : ' '),
            () => {
              saveGoals(prevGoalsSnap);
              renderAll();
              showToast('واریز به هدف لغو شد');
            }
          );
        }
      }
    }

    function promptPartialBillPay(billId, targetYm) {
      const b = getLockedBills().find(x => x.id === billId);
      if (!b) return;
      const inf = billDueInfo(b);
      const ym = targetYm || inf.ym || monthKeyFromDate(todayJalali());
      const rem = billRemainingForMonth(b, ym);
      if (rem <= 0) { showToast('این قسط برای این ماه تسویه شده است'); return; }
      const mLbl = JALALI_MONTHS[Number(ym.split('/')[1]) - 1] || ym;
      openJibInputSheet({
        title: 'پرداخت جزئی «' + b.title + '»',
        subtitle: 'مانده ' + mLbl + ': ' + fmt(rem) + ' تومان',
        value: String(Math.round(rem / 2)),
        placeholder: 'مبلغ پرداختی (تومان)',
        isMoney: true,
        onConfirm: function(raw) {
          const amt = parseNum(raw);
          if (amt <= 0) { showToast('مبلغ معتبر وارد کن'); return; }
          runVoiceQaAction('execPartialBill:' + b.id + ':' + amt + ':' + encodeURIComponent(b.card || '') + ':' + encodeURIComponent(ym));
        }
      });
    }

    function parsePersianTargetDate(rawTxt) {
      const t = toEn(normFa(rawTxt || '')).trim();
      const todayStr = todayJalali();
      const tp = parseJalaliParts(todayStr) || [1405, 9, 1];
      if (!t) return null;
      const fullM = t.match(/(1[34]\d{2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);
      if (fullM) return { jy: +fullM[1], jm: +fullM[2], jd: +fullM[3], label: toFa(+fullM[3]) + ' ' + (JALALI_MONTHS[+fullM[2] - 1] || '') + ' ' + toFa(+fullM[1]) };
      if (t.includes('پس‌فردا') || t.includes('پس فردا')) {
        const s = shiftJalaliDate(todayStr, 2); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'پس‌فردا (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('فردا')) {
        const s = shiftJalaliDate(todayStr, 1); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'فردا (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('پریروز')) {
        const s = shiftJalaliDate(todayStr, -2); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'پریروز (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('دیروز')) {
        const s = shiftJalaliDate(todayStr, -1); const p = parseJalaliParts(s);
        return p ? { jy: p[0], jm: p[1], jd: p[2], label: 'دیروز (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' } : null;
      }
      if (t.includes('امروز')) {
        return { jy: tp[0], jm: tp[1], jd: tp[2], label: 'امروز (' + toFa(tp[2]) + ' ' + JALALI_MONTHS[tp[1] - 1] + ')' };
      }
      // نام ماه شمسی + روز (مثلاً «۱۵ آذر» یا «۲۵ دی»)
      const normT = normalizeColloquialNums(t);
      for (let mIdx = 0; mIdx < JALALI_MONTHS.length; mIdx++) {
        const mName = JALALI_MONTHS[mIdx];
        const rx = new RegExp('(\\d{1,2})\\s*(?:ام|م)?\\s*' + mName);
        const mm = normT.match(rx);
        if (mm) {
          const dVal = Math.min(31, Math.max(1, parseInt(mm[1], 10)));
          return { jy: tp[0], jm: mIdx + 1, jd: dVal, label: toFa(dVal) + ' ' + mName };
        }
      }
      // روز عددی ماه جاری (مثلاً «روز ۱۸»، «۱۸ این ماه»، «تاریخ ۲۰»)
      const dayM = normT.match(/(?:روز|تاریخ)\s*(\d{1,2})|(\d{1,2})\s*(?:ام|م)?\s*(?:این ماه|ماه)/);
      if (dayM) {
        const dVal = Math.min(31, Math.max(1, parseInt(dayM[1] || dayM[2], 10)));
        return { jy: tp[0], jm: tp[1], jd: dVal, label: toFa(dVal) + ' ' + JALALI_MONTHS[tp[1] - 1] };
      }
      // روز هفته (شنبه تا جمعه -> نزدیک‌ترین روز پیش‌رو)
      const wkNames = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
      const wkAliases = [['یکشنبه', 'یک شنبه'], ['دوشنبه', 'دو شنبه'], ['سه‌شنبه', 'سه شنبه'], ['چهارشنبه', 'چهار شنبه'], ['پنجشنبه', 'پنج شنبه'], ['جمعه'], ['شنبه']];
      for (let wIdx = 0; wIdx < wkAliases.length; wIdx++) {
        if (wkAliases[wIdx].some(al => t.includes(al))) {
          const curDow = new Date().getDay(); // 0=Sun ... 6=Sat
          const diff = (wIdx - curDow + 7) % 7;
          const s = shiftJalaliDate(todayStr, diff);
          const p = parseJalaliParts(s);
          if (p) return { jy: p[0], jm: p[1], jd: p[2], label: wkNames[wIdx] + ' (' + toFa(p[2]) + ' ' + JALALI_MONTHS[p[1] - 1] + ')' };
        }
      }
      return null;
    }


    // ==================== v1.0.4: ماشین حساب صوتی دقیق (فارسی گفتاری، فرمول LTR، پاسخ کوتاه، فالوآپ کامل) ====================
    window.__lastCalcAmount = 0;
    window.__inCalcFollowup = false;

    function _safeEvalMathExpr(exprStr) {
      const tokens = [];
      const s = String(exprStr || '').replace(/\s+/g, '');
      let i = 0;
      while (i < s.length) {
        const ch = s[i];
        if ((ch >= '0' && ch <= '9') || ch === '.') {
          let num = '';
          let dot = 0;
          while (i < s.length && ((s[i] >= '0' && s[i] <= '9') || s[i] === '.')) {
            if (s[i] === '.') { if (++dot > 1) return NaN; }
            num += s[i++];
          }
          const v = parseFloat(num);
          if (!Number.isFinite(v)) return NaN;
          tokens.push({ t: 'n', v });
        } else if ('+-*/()'.includes(ch)) {
          tokens.push({ t: 'o', v: ch });
          i++;
        } else {
          return NaN;
        }
      }
      if (!tokens.length) return NaN;
      let pos = 0;
      const peek = () => tokens[pos];
      const next = () => tokens[pos++];
      function parseExpr() {
        let left = parseTerm();
        while (peek() && peek().t === 'o' && (peek().v === '+' || peek().v === '-')) {
          const op = next().v;
          const right = parseTerm();
          left = op === '+' ? (left + right) : (left - right);
        }
        return left;
      }
      function parseTerm() {
        let left = parseUnary();
        while (peek() && peek().t === 'o' && (peek().v === '*' || peek().v === '/')) {
          const op = next().v;
          const right = parseUnary();
          if (op === '/') { if (right === 0) return NaN; left = left / right; }
          else left = left * right;
        }
        return left;
      }
      function parseUnary() {
        if (peek() && peek().t === 'o' && peek().v === '-') { next(); return -parseUnary(); }
        if (peek() && peek().t === 'o' && peek().v === '+') { next(); return parseUnary(); }
        return parsePrimary();
      }
      function parsePrimary() {
        const tok = peek();
        if (!tok) return NaN;
        if (tok.t === 'n') { next(); return tok.v; }
        if (tok.t === 'o' && tok.v === '(') {
          next();
          const val = parseExpr();
          if (!peek() || peek().t !== 'o' || peek().v !== ')') return NaN;
          next();
          return val;
        }
        return NaN;
      }
      const res = parseExpr();
      return (pos === tokens.length && Number.isFinite(res)) ? res : NaN;
    }

    function _persianWordsToDigits(str) {
      if (!str) return '';
      let s = toEn(normFa(String(str)))
        .replace(/\u200c/g, ' ')
        .replace(/٫/g, '.')
        .replace(/[،,٬_]/g, '')
        // Split glued Persian words like "سه‌میلیون", "دومیلیون", "پنج‌هزار", "صدتومن"
        .replace(/(یک|دو|سه|چهار|پنج|شش|شیش|هفت|هشت|نه|ده|صد|دویست|سیصد|چهارصد|پانصد|پونصد)(میلیارد|میلیون|ملیون|هزار|تومان|تومن|درصد)/g, '$1 $2')
        .replace(/(\d+(?:\.\d+)?)(میلیارد|میلیون|ملیون|هزار|تومان|تومن|درصد)/g, '$1 $2')
        .replace(/پونصد/g, 'پانصد')
        .replace(/دوصد/g, 'دویست')
        .replace(/شیشصد/g, 'ششصد')
        .replace(/شیش/g, 'شش')
        .replace(/چار/g, 'چهار')
        .replace(/هیجده/g, 'هجده')
        .replace(/هفده/g, 'هفده');

      const map = {
        'صفر': 0, 'یک': 1, 'یه': 1, 'دو': 2, 'سه': 3, 'چهار': 4, 'پنج': 5, 'شش': 6, 'هفت': 7, 'هشت': 8, 'نه': 9,
        'ده': 10, 'یازده': 11, 'دوازده': 12, 'سیزده': 13, 'چهارده': 14, 'پانزده': 15, 'پونزده': 15,
        'شانزده': 16, 'شونزده': 16, 'هفده': 17, 'هجده': 18, 'نوزده': 19,
        'بیست': 20, 'سی': 30, 'چهل': 40, 'پنجاه': 50, 'شصت': 60, 'هفتاد': 70, 'هشتاد': 80, 'نود': 90,
        'صد': 100, 'یکصد': 100, 'دویست': 200, 'سیصد': 300, 'چهارصد': 400, 'پانصد': 500, 'ششصد': 600, 'هفتصد': 700, 'هشتصد': 800, 'نهصد': 900
      };
      // Protect fraction idioms
      s = s.replace(/یک\s*سوم/g, '__FRAC_1_3__').replace(/یک\s*چهارم/g, '__FRAC_1_4__');

      const toks = s.split(/\s+/).filter(Boolean);
      const out = [];
      let i = 0;
      while (i < toks.length) {
        const w = toks[i];
        if (Object.prototype.hasOwnProperty.call(map, w)) {
          let acc = map[w];
          let j = i + 1;
          while (j < toks.length) {
            if (toks[j] === 'و' && j + 1 < toks.length) {
              if (toks[j + 1] === 'نیم') {
                acc += 0.5;
                j += 2;
                break;
              }
              if (Object.prototype.hasOwnProperty.call(map, toks[j + 1])) {
                const nxt = map[toks[j + 1]];
                if ((acc >= 100 && nxt < 100) || (acc >= 20 && acc < 100 && nxt < 10) || (acc >= 100 && acc % 100 >= 20 && nxt < 10)) {
                  acc += nxt;
                  j += 2;
                  continue;
                }
              }
            } else if (Object.prototype.hasOwnProperty.call(map, toks[j])) {
              const nxt = map[toks[j]];
              if ((acc >= 100 && nxt < 100) || (acc >= 20 && acc < 100 && nxt < 10)) {
                acc += nxt;
                j += 1;
                continue;
              }
            }
            break;
          }
          out.push(String(acc));
          i = j;
        } else if (w === 'نیم' && (i === 0 || !/^\d/.test(toks[i - 1]))) {
          out.push('0.5');
          i++;
        } else {
          out.push(w);
          i++;
        }
      }
      return out.join(' ')
        .replace(/(\d+(?:\.\d+)?)\s+و\s+نیم/g, (_, n) => String(parseFloat(n) + 0.5))
        .replace(/__FRAC_1_3__/g, 'یک سوم')
        .replace(/__FRAC_1_4__/g, 'یک چهارم');
    }

    // Converts every Persian compound monetary amount inside a string into an exact numeric token!
    // Handles: "3 میلیون و 450 هزار و 500", "3 میلیون و 200", "3 میلیون و نیم", "250 هزار و 500", "250 تومن" -> 250000
    function _collapsePersianAmountsInExpr(str) {
      let s = _persianWordsToDigits(str);
      // 1) "X میلیارد و Y میلیون و Z هزار"
      s = s.replace(/(\d+(?:\.\d+)?)\s*میلیارد\s*و\s*(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(\d+(?:\.\d+)?)\s*هزار(?:\s*(?:تومان|تومن|تون))?/g,
        (_, b, m, k) => String(Math.round(parseFloat(b)*1e9 + parseFloat(m)*1e6 + parseFloat(k)*1e3)));
      // 2) "X میلیارد و Y میلیون" or "X میلیارد و Y"
      s = s.replace(/(\d+(?:\.\d+)?)\s*میلیارد\s*و\s*(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)?(?:\s*(?:تومان|تومن|تون))?/g,
        (_, b, m) => {
          const mv = parseFloat(m);
          return String(Math.round(parseFloat(b)*1e9 + (mv < 1000 ? mv*1e6 : mv)));
        });
      // 3) "X میلیون و نیم"
      s = s.replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(?:نیم|0\.5)(?:\s*(?:تومان|تومن|تون))?/g,
        (_, m) => String(Math.round((parseFloat(m) + 0.5) * 1e6)));
      // 4) "X میلیون و Y هزار و Z" (e.g. 3 میلیون و 450 هزار و 500)
      s = s.replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(\d+(?:\.\d+)?)\s*هزار\s*و\s*(\d+(?:\.\d+)?)(?:\s*(?:تومان|تومن|تون))?/g,
        (_, m, k, r) => String(Math.round(parseFloat(m)*1e6 + parseFloat(k)*1e3 + parseFloat(r))));
      // 5) "X میلیون و Y هزار" OR colloquial "X میلیون و Y" (e.g. 3 میلیون و 450 منهای 2 میلیون و 180)
      s = s.replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)\s*و\s*(\d+(?:\.\d+)?)(?:\s*هزار)?(?:\s*(?:تومان|تومن|تون|تومنی))?/g,
        (_, m, k) => {
          const kv = parseFloat(k);
          return String(Math.round(parseFloat(m)*1e6 + (kv < 1000 ? kv*1e3 : kv)));
        });
      // 6) "X هزار و Y" (e.g. 250 هزار و 500)
      s = s.replace(/(\d+(?:\.\d+)?)\s*هزار\s*و\s*(\d+(?:\.\d+)?)(?:\s*(?:تومان|تومن|تون|تومنی))?/g,
        (_, k, r) => String(Math.round(parseFloat(k)*1e3 + parseFloat(r))));
      // 7) Single-unit amounts: میلیارد / میلیون / هزار
      s = s.replace(/(\d+(?:\.\d+)?)\s*میلیارد(?:\s*(?:تومان|تومن|تون|تومنی))?/g, (_, n) => String(Math.round(parseFloat(n)*1e9)));
      s = s.replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون)(?:\s*(?:تومان|تومن|تون|تومنی))?/g, (_, n) => String(Math.round(parseFloat(n)*1e6)));
      s = s.replace(/(\d+(?:\.\d+)?)\s*هزار(?:\s*(?:تومان|تومن|تون|تومنی))?/g, (_, n) => String(Math.round(parseFloat(n)*1e3)));
      // 8) Colloquial Persian "X تومن / تومان" where X < 5000 means X*1000 (consistent with extractPersianAmount!)
      s = s.replace(/(\d+(?:\.\d+)?)\s*(?:تومان|تومن|تون|تومنی)/g, (_, n) => {
        const v = parseFloat(n);
        return String(v < 5000 ? Math.round(v * 1000) : Math.round(v));
      });
      return s;
    }

    function _parseVoiceCalcNumberToken(raw) {
      if (!raw) return NaN;
      const totalBal = typeof getActiveTotalBalance === 'function' ? getActiveTotalBalance() : 0;
      const totalLocked = typeof getTotalLockedThisMonth === 'function' ? getTotalLockedThisMonth() : 0;
      const spendable = Math.max(0, totalBal - totalLocked);
      const da = typeof computeDailyAllowance === 'function' ? computeDailyAllowance() : { remaining: 0, daily: 0 };

      const sRaw = _persianWordsToDigits(raw).trim();
      if (/^(?:موجودیم|کل\s*موجودی|موجودی\s*کل|موجودی)$/.test(sRaw)) return totalBal;
      if (/^(?:قابل\s*خرجم|موجودی\s*قابل\s*خرج|قابل\s*خرج)$/.test(sRaw)) return spendable;
      if (/^(?:مانده\s*امروز|سهمیه\s*امروز|بودجه\s*امروز)$/.test(sRaw)) return Math.max(0, da.remaining || 0);
      if (/^(?:همین|نتیجه|قبلی|این\s*مبلغ)$/.test(sRaw) && window.__lastCalcAmount > 0) return window.__lastCalcAmount;

      const collapsed = _collapsePersianAmountsInExpr(raw).replace(/(?:ریال|عدد|دونه|دانه)/g, '').trim();
      if (/^\d+(?:\.\d+)?$/.test(collapsed)) return parseFloat(collapsed);
      return NaN;
    }

    function _formatLtrFormula(exprAscii, resultVal) {
      const pretty = exprAscii
        .replace(/\d+(?:\.\d+)?/g, (m) => {
          const n = parseFloat(m);
          return Number.isFinite(n) ? (Number.isInteger(n) ? fmt(n) : toFa(n)) : m;
        })
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/-/g, ' − ')
        .replace(/\s+/g, ' ').trim();
      const resStr = (resultVal < 0 ? '−' : '') + fmt(Math.round(Math.abs(resultVal)));
      return pretty + ' = ' + resStr;
    }

    function _buildVoiceCalcAnalysis(amount, ltrFormula, extraShortNote) {
      const rounded = Math.round(amount);
      const absAmt = Math.abs(rounded);
      window.__lastCalcAmount = absAmt;

      const totalBal = typeof getActiveTotalBalance === 'function' ? getActiveTotalBalance() : 0;
      const totalLocked = typeof getTotalLockedThisMonth === 'function' ? getTotalLockedThisMonth() : 0;
      const spendable = Math.max(0, totalBal - totalLocked);
      const da = typeof computeDailyAllowance === 'function' ? computeDailyAllowance() : { daily: 0, remaining: 0 };

      const resNum = (rounded < 0 ? '−' : '') + fmt(absAmt);
      const insights = [];
      let isWarn = false;

      if (extraShortNote) insights.push(extraShortNote);
      if (absAmt > 0 && spendable > 0) {
        if (absAmt <= spendable) {
          const pct = (absAmt / spendable) * 100;
          const pctStr = pct >= 10 ? toFa(Math.round(pct)) : toFa(Number(pct.toFixed(1)));
          let part = pctStr + '٪ قابل خرج';
          if (da && da.remaining > 0 && absAmt <= da.remaining) {
            part += ' • مانده امروز: ' + fmt(da.remaining - absAmt) + ' ت';
          } else if (da && da.daily > 0) {
            const daysEq = absAmt / da.daily;
            part += ' • معادل ' + toFa(Number(daysEq.toFixed(1))) + ' روز بودجه';
          }
          insights.push(part);
        } else {
          isWarn = true;
          insights.push('' + fmt(absAmt - spendable) + ' ت بیشتر از قابل خرجت');
        }
      }

      const insightStr = insights.join(' • ');
      const plainAnswer = ['' + resNum + ' تومان', ltrFormula, insightStr].filter(Boolean).join('\n');

      const html =
        '<div class="vc-card">' +
          '<div class="vc-top">' +
            '<span class="vc-badge">ماشین‌حساب</span>' +
            '<div class="vc-hero-val">' + escapeHtml(resNum) + '<span class="vc-unit">تومان</span></div>' +
          '</div>' +
          (ltrFormula ? '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltrFormula) + '</div>' : '') +
          (insightStr ? '<div class="calc-insight-line' + (isWarn ? ' warn' : '') + '">' + escapeHtml(insightStr) + '</div>' : '') +
        '</div>';

      const actions = absAmt > 0 ? [
        { label: 'ثبت هزینه', code: 'calcTx:expense:' + absAmt },
        { label: 'ثبت درآمد', code: 'calcTx:income:' + absAmt },
        { label: 'انتقال کارت', code: 'calcTransfer:' + absAmt },
        { label: 'یادآور / قسط', code: 'calcReminder:' + absAmt },
        { label: 'قرض / دنگ', code: 'calcDebt:' + absAmt },
        { label: 'کپی', code: 'copyAmt:' + absAmt }
      ] : [];

      return { kind: 'qa', answer: plainAnswer, html, actions };
    }

    function _normPhoneticFa(str) {
      return normFa(String(str || ''))
        .replace(/\u200c/g, '')
        .replace(/ماه\s*بی/g, 'ماوی')
        .replace(/[صث]/g, 'س')
        .replace(/[ذضظ]/g, 'ز')
        .replace(/ط/g, 'ت')
        .replace(/ق/g, 'غ')
        .replace(/ح/g, 'ه')
        .replace(/[آاع]/g, 'ا')
        .replace(/ب/g, 'و')
        .replace(/\s+/g, '');
    }

    function _levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (!m) return n;
      if (!n) return m;
      const dp = Array.from({ length: m + 1 }, (_, i) => i);
      for (let j = 1; j <= n; j++) {
        let prev = dp[0];
        dp[0] = j;
        for (let i = 1; i <= m; i++) {
          const tmp = dp[i];
          dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
          prev = tmp;
        }
      }
      return dp[m];
    }

    function _findPhoneticEntity(utterance, items, getName) {
      if (!items || !items.length) return null;
      const uNorm = normFa(utterance);
      // 1) Exact substring match
      const exact = items.find(it => { const nm = normFa(getName(it) || ''); return nm.length >= 2 && uNorm.includes(nm); });
      if (exact) return exact;
      // 2) Existing fuzzyFindName
      const names = items.map(it => getName(it) || '').filter(Boolean);
      if (typeof fuzzyFindName === 'function') {
        const fz = fuzzyFindName(uNorm, names);
        if (fz) {
          const hit = items.find(it => getName(it) === fz);
          if (hit) return hit;
        }
      }
      // 3) Phonetic Persian matching (handles "ماه بی ماساژ" -> "ماوی ماساژ" etc.)
      const uPhon = _normPhoneticFa(utterance);
      let best = null, bestScore = 0;
      for (const it of items) {
        const rawNm = getName(it) || '';
        const nmPhon = _normPhoneticFa(rawNm);
        if (nmPhon.length < 3) continue;
        if (uPhon.includes(nmPhon)) return it;
        // Sliding window comparison over uPhon
        const wLen = nmPhon.length;
        for (let k = 0; k <= Math.max(0, uPhon.length - wLen); k++) {
          const sub = uPhon.slice(k, k + wLen);
          const dist = _levenshtein(nmPhon, sub);
          const sim = 1 - (dist / Math.max(wLen, 1));
          if (sim > bestScore) { bestScore = sim; best = it; }
        }
      }
      return bestScore >= 0.72 ? best : null;
    }

    function _renderPartialSettlementCard(opts) {
      const { badgeText, badgeCls, entityName, prevAmt, paidAmt, newRem, deltaLbl, prevLbl, remLbl, ctaLabel, ctaCode, ctaCls, pctPaid, subNote, selectedCard, showCardPicker, isPositiveDelta } = opts;
      window.__lastCalcAmount = paidAmt;
      const opSign = isPositiveDelta ? '+' : '−';
      const ltrFormula = fmt(prevAmt) + ' ' + opSign + ' ' + fmt(paidAmt) + ' = ' + fmt(newRem);
      const pct = Math.max(0, Math.min(100, Math.round(pctPaid || 0)));

      let cardPickerHtml = '';
      if (showCardPicker) {
        const activeAccs = getOrderedCards(state.accounts.filter(a => !a.archived));
        if (activeAccs.length > 0) {
          const optsHtml = activeAccs.map(a =>
            '<option value="' + escapeHtml(a.name) + '"' + (a.name === selectedCard ? ' selected' : '') + '>' + escapeHtml(a.name) + '</option>'
          ).join('');
          cardPickerHtml =
            '<div class="vc-card-pick-row">' +
              '<span>کارت بانکی:</span>' +
              '<select id="vcCardPick" class="vc-card-select">' + optsHtml + '</select>' +
            '</div>';
        }
      }

      const html =
        '<div class="vc-card">' +
          '<div class="vc-top">' +
            '<span class="vc-badge ' + escapeHtml(badgeCls || '') + '">' + escapeHtml(badgeText) + '</span>' +
            '<span class="vc-entity-name">' + escapeHtml(entityName) + '</span>' +
          '</div>' +
          '<div class="vc-delta-grid">' +
            '<div class="vc-stat-cell"><span class="vc-stat-lbl">' + escapeHtml(prevLbl) + '</span><span class="vc-stat-num">' + fmt(prevAmt) + '</span></div>' +
            '<div class="vc-stat-cell"><span class="vc-stat-lbl">' + escapeHtml(deltaLbl) + '</span><span class="vc-stat-num pos">' + opSign + fmt(paidAmt) + '</span></div>' +
            '<div class="vc-stat-cell"><span class="vc-stat-lbl">' + escapeHtml(remLbl) + '</span><span class="vc-stat-num acc">' + fmt(newRem) + '</span></div>' +
          '</div>' +
          '<div class="vc-prog-wrap">' +
            '<div class="vc-prog-track"><div class="vc-prog-fill" style="width:' + pct + '%;"></div></div>' +
            '<span class="vc-prog-pct">' + toFa(pct) + '٪</span>' +
          '</div>' +
          '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltrFormula) + '</div>' +
          cardPickerHtml +
          (subNote ? '<div class="calc-insight-line">' + escapeHtml(subNote) + '</div>' : '') +
          '<button type="button" class="vc-primary-btn ' + escapeHtml(ctaCls || '') + '" onclick="runVoiceQaAction(\'' + escJsAttr(ctaCode) + '\')">' + escapeHtml(ctaLabel) + '</button>' +
        '</div>';
      const plainAnswer = badgeText + ' (' + entityName + ')\n' + ltrFormula;
      return { kind: 'qa', answer: plainAnswer, html, actions: [] };
    }

    // ==================== v1.0.6: محاسبات هوشمند روی قسط‌ها، کارفرماها، قرض‌ها، اشتراک‌ها و اهداف (با تطبیق فونتیک و Undo) ====================
    function parseVoiceEntityMath(rawTxt, defCard, matchedAcc) {
      if (!rawTxt) return null;
      const orig = normFa(rawTxt).trim();
      const s = _collapsePersianAmountsInExpr(orig.replace(/(میلیارد|میلیون|ملیون|هزار|تومان|تومن)ش(?![آ-ی])/g, '$1'));
      const amtMatches = s.match(/\d+(?:\.\d+)?/g) || [];
      const nums = amtMatches.map(Number).filter(n => Number.isFinite(n) && n > 0);
      const payAmt = nums.length ? Math.round(nums[nums.length - 1]) : 0;
      const useCard = matchedAcc || defCard || 'بلو';

      // ---------- 1) پرداخت جزئی قسط این ماه (شامل «مابقی / بقیه قسط ...») ----------
      const wantsRestOfBill = /(?:مابقی|بقیه|باقیمانده|باقی\s*مانده|کل\s*مانده)/.test(orig);
      const isBillPayIntent = /(?:قسط|اقساط|وام|اجاره)/.test(orig) && (payAmt > 0 || wantsRestOfBill) && /(?:دادم|پرداخت|واریز|زدم|ریختم|کم\s*(?:کن|شه|بشه|شود)|کسر\s*(?:کن|شه|بشه|شود)|بابت|تسویه)/.test(orig)
        && !/(?:ویرایش|تغییر|اضافه\s*کن|جدید|بساز|حذف)/.test(orig);
      if (isBillPayIntent && typeof getLockedBills === 'function') {
        const curM = monthKeyFromDate(todayJalali());
        const activeBills = getLockedBills().filter(b => !billIsFinished(b) && billRemainingForMonth(b, curM) > 0);
        if (activeBills.length) {
          const bill = _findPhoneticEntity(orig, activeBills, b => b.title) || (activeBills.length === 1 ? activeBills[0] : null);
          if (bill) {
            const fullAmt = Number(bill.amount) || 0;
            const prevRem = billRemainingForMonth(bill, curM);
            let actualPaid = wantsRestOfBill && payAmt <= 0 ? prevRem : payAmt;
            if (nums.length >= 2) {
              const nonFull = nums.filter(n => Math.abs(n - fullAmt) > 100);
              if (nonFull.length) actualPaid = Math.round(nonFull[nonFull.length - 1]);
            }
            if (actualPaid > 0) {
              const newRem = Math.max(0, prevRem - actualPaid);
              const totalPaidNow = (fullAmt - prevRem) + actualPaid;
              const pct = fullAmt > 0 ? Math.min(100, (totalPaidNow / fullAmt) * 100) : 100;
              const accInTitle = matchedAcc && normFa(bill.title || '').includes(normFa(matchedAcc));
              const billCard = (!accInTitle && matchedAcc) ? matchedAcc : (bill.card || useCard);
              return _renderPartialSettlementCard({
                badgeText: newRem === 0 ? 'تسویه کامل قسط' : 'پرداخت جزئی قسط',
                badgeCls: newRem === 0 ? 'emerald' : 'amber',
                entityName: bill.title,
                prevAmt: prevRem,
                paidAmt: actualPaid,
                newRem,
                prevLbl: 'مانده این ماه',
                deltaLbl: 'پرداختی الان',
                remLbl: 'مانده جدید',
                pctPaid: pct,
                selectedCard: billCard,
                showCardPicker: true,
                ctaLabel: 'تایید و ثبت ' + fmt(actualPaid) + ' تومان',
                ctaCode: 'execPartialBill:' + bill.id + ':' + actualPaid + ':' + encodeURIComponent(billCard),
                ctaCls: newRem === 0 ? 'emerald' : ''
              });
            }
          }
        }
      }

      // ---------- 1.5) ثبت و گزارش صوتی اضافه‌کاری (دقیق: یک ساعت و نیم، ربع، دقیقه، بازه زمانی + استخراج دقیق توضیحات) ----------
      if (/(?:اضافه\s*کار|اضافه‌کار|اضافه\s*کاری|اضافه‌کاری|ساعت\s*کاری|ساعت\s*کار)/.test(orig)) {
        if (typeof isFixedSalaryEnabled === 'function' && !isFixedSalaryEnabled()) {
          return {
            kind: 'qa',
            answer: 'بخش حقوق ثابت و اضافه‌کاری در تنظیمات غیرفعال است. برای استفاده، اول از تنظیمات فعالش کن.',
            actions: [{ label: 'باز کردن تنظیمات حقوق', code: 'openSalarySettings' }]
          };
        }
        const isQueryOt = /(?:چند\s*ساعت|چقدر|جمع|کل|لیست|گزارش|آخر\s*ماه|این\s*ماه\s*چند|ساعت\s*کاریم)/.test(orig)
          && !/(?:ثبت|اضافه\s*کن|بزن|بذار|بزار|بنویس|داشتم|انجام\s*دادم|کردم)/.test(orig);
        if (isQueryOt && typeof getOvertimeMonthStats === 'function') {
          const curM = monthKeyFromDate(todayJalali());
          const st = getOvertimeMonthStats(curM);
          const mLbl = typeof formatMonthLabel === 'function' ? formatMonthLabel(curM) : curM;
          if (!st.count) {
            return { kind: 'qa', answer: 'در ' + mLbl + ' هنوز اضافه‌کاری ثبت نشده است.', actions: [{ label: 'ثبت اضافه‌کاری', code: 'openOvertime' }] };
          }
          const lines = st.items.slice(0, 5).map(x => '• ' + x.title + ': ' + formatHoursFa(x.hours) + ' (' + toFa(x.date) + ')');
          return {
            kind: 'qa',
            answer: 'جمع اضافه‌کاری ' + mLbl + ': ' + formatHoursFa(st.hours) + (st.payout > 0 ? (' · مبلغ: ' + fmt(st.payout) + ' تومان') : '') + ' (' + toFa(st.count) + ' مورد)\n' + lines.join('\n'),
            actions: [{ label: 'مشاهده و مدیریت اضافه‌کاری', code: 'openOvertime' }]
          };
        }

        const parsedDur = typeof parsePersianOvertimeDuration === 'function'
          ? parsePersianOvertimeDuration(orig)
          : { hours: 0, timeRange: '' };
        const otHours = parsedDur.hours;
        const timeRangeStr = parsedDur.timeRange || '';

        if (otHours > 0 && otHours <= 24) {
          const otDate = typeof detectVoiceDate === 'function' ? detectVoiceDate(orig) : todayJalali();
          const otYm = monthKeyFromDate(otDate);
          const prevSt = getOvertimeMonthStats(otYm);
          const newTotalH = Math.round((prevSt.hours + otHours) * 100) / 100;
          const title = typeof extractOvertimeTitle === 'function' ? extractOvertimeTitle(orig) : 'اضافه‌کاری';
          const mLbl = typeof formatMonthLabel === 'function' ? formatMonthLabel(otYm) : otYm;
          const otRate = typeof getOvertimeHourlyRate === 'function' ? getOvertimeHourlyRate() : 0;
          const otPayThis = otRate > 0 ? Math.round(otHours * otRate) : 0;
          const otPayMonth = otRate > 0 ? Math.round(newTotalH * otRate) : 0;
          const clockSvg = '<svg class="vc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
          const html =
            '<div class="vc-card">' +
              '<div class="vc-top">' +
                '<span class="vc-badge purple">' + clockSvg + ' ثبت اضافه‌کاری</span>' +
                '<span class="vc-entity-name">' + escapeHtml(title) + '</span>' +
              '</div>' +
              '<div class="vc-hero-val">' + formatHoursFa(otHours) + (otPayThis > 0 ? ' <span class="vc-unit">(' + fmt(otPayThis) + ' ت)</span>' : '') + '</div>' +
              '<div class="vc-delta-grid cols-2">' +
                '<div class="vc-stat-cell"><span class="vc-stat-lbl">تاریخ</span><span class="vc-stat-num">' + toFa(otDate) + '</span></div>' +
                '<div class="vc-stat-cell"><span class="vc-stat-lbl">جمع ' + escapeHtml(mLbl) + '</span><span class="vc-stat-num acc">' + formatHoursFa(newTotalH) + '</span></div>' +
              '</div>' +
              ((timeRangeStr || otPayMonth > 0) ? '<div class="calc-insight-line">' + [timeRangeStr ? ('بازه: ' + toFa(timeRangeStr)) : '', otPayMonth > 0 ? ('مبلغ کل ماه: ' + fmt(otPayMonth) + ' ت') : ''].filter(Boolean).join(' · ') + '</div>' : '') +
              '<button type="button" class="vc-primary-btn emerald" onclick="runVoiceQaAction(\'' + escJsAttr('execOvertime:' + otHours + ':' + encodeURIComponent(title) + ':' + encodeURIComponent(otDate) + ':' + encodeURIComponent(timeRangeStr)) + '\')">تایید و ثبت ' + formatHoursFa(otHours) + ' اضافه‌کاری</button>' +
            '</div>';
          return {
            kind: 'qa',
            answer: 'ثبت اضافه‌کاری «' + title + '» به مدت ' + formatHoursFa(otHours),
            html,
            actions: []
          };
        }

        // اگر کاربر فقط گفت «ثبت اضافه کار کار مصاحبه» بدون ساعت، فرم اضافه‌کاری را با شرح آماده باز کن
        if (/(?:ثبت|اضافه\s*کن|بزن|بذار|بزار|بنویس|یادداشت)/.test(orig)) {
          const preTitle = typeof extractOvertimeTitle === 'function' ? extractOvertimeTitle(orig) : 'اضافه‌کاری';
          setTimeout(() => {
            closeSheet('aiVoiceSheet');
            openOvertimeSheet(null, true);
            const ti = document.getElementById('otTitle');
            if (ti && preTitle !== 'اضافه‌کاری') ti.value = preTitle;
            const hi = document.getElementById('otHours');
            if (hi) hi.focus();
          }, 80);
          return { kind: 'qa', answer: 'فرم اضافه‌کاری برای «' + preTitle + '» باز شد؛ مدت (ساعت) را انتخاب کن.' };
        }
      }

      // ---------- 2) ساخت هدف جدید صوتی (باکس بلوبانک / کارت + قفل کردن مبلغ از کارت) و واریز/قفل روی هدف ----------
      if (/(?:هدف|پس‌انداز|پس\s*انداز|باکس\s*بلو)/.test(orig) && !/(?:حذف|پاک\s*کن|ویرایش|چقدر|چند|مانده\s*هدف|لیست\s*اهداف)/.test(orig)) {
        const isBoxIntent = /(?:باکس|بلو\s*باکس|باکس\s*بلو|باکس\s*بلوبانک|باکس\s*بلو\s*بانک)/.test(orig);
        const wantsLock = /(?:قفل|بلاک|کنار\s*بذار|کنار\s*بزار|از\s*کارت)/.test(orig);
        const wantsNewGoal = /(?:هدف\s*جدید|یه\s*هدف|یک\s*هدف|بساز|تعریف\s*کن|ایجاد\s*کن|باز\s*کن|بذار\s*به\s*اسم)/.test(orig);
        const wantsDepositOrLock = /(?:اضافه|واریز|کنار\s*بذار|کنار\s*بزار|بریز|بذار|بزار|بزن|قفل\s*کن|قفل\s*شه|قفل\s*بشه|توش\s*بذار|تو\s*هدف)/.test(orig);
        const refersToExistingNewGoal = /(?:از\s*این|توی?\s*هدف\s*جدید|در\s*هدف\s*جدید|روی\s*هدف\s*جدید|به\s*هدف\s*جدید|همین\s*هدف|این\s*هدف|هدف\s*جدیده)/.test(orig);

        // تطبیق کارت بانکی (با اولویت بلوبانک برای باکس)
        const activeAccs = (state.accounts || []).filter(a => a && !a.archived);
        const bluAcc = activeAccs.find(a => /بلو|blu/i.test(a.name || ''));
        const textMatchedAcc = activeAccs.find(a => {
          const nm = normFa(a.name || '').trim();
          if (!nm) return false;
          if (orig.includes(nm)) return true;
          if (/بلو/.test(nm) && /(?:بلو\s*بانک|بلوبانک|بلو)/.test(orig)) return true;
          return false;
        });
        const resolvedGoalCard = isBoxIntent
          ? (bluAcc ? bluAcc.name : (textMatchedAcc ? textMatchedAcc.name : useCard))
          : (textMatchedAcc ? textMatchedAcc.name : (matchedAcc || defCard || resolveActiveCardName('')));

        // استخراج تمیز عنوان هدف
        const extractGoalTitle = () => {
          let t = normFa(orig).replace(/\u200c/g, ' ').replace(/[،,؛;:«»"]/g, ' ');
          t = t.replace(/(میلیارد|میلیون|ملیون|هزار|تومان|تومن)ش(?![آ-ی])/g, ' ');
          t = t.replace(/(?<![آ-ی])(?:\d+(?:[.,٫]\d+)?|یک|یه|دو|سه|چهار|پنج|شش|هفت|هشت|نه|ده|یازده|دوازده|پانزده|بیست|سی|چهل|پنجاه|صد|دویست|سیصد|پانصد)\s*(?:و\s*نیم\s*)?(?:میلیارد|میلیون|ملیون|هزار)?\s*(?:تومان|تومن|تومنی|تومانی)?(?![آ-ی])/g, ' ');
          const stops = [
            'هدف\\s+جدید', 'هدف\\s+پس\\s*انداز', 'پس\\s*انداز', 'باکس\\s+بلو\\s*بانک', 'باکس\\s+بلوبانک', 'باکس\\s+بلو', 'بلو\\s*باکس',
            'کارت\\s+بلو\\s*بانک', 'کارت\\s+بلوبانک', 'کارت\\s+بلو', 'بلو\\s*بانک', 'بلوبانک',
            'از\\s+این', 'از\\s+کارت', 'روی\\s+کارت', 'به\\s+کارت', 'در\\s+کارت', 'تو\\s+کارت',
            'قفل\\s+کنه?', 'قفل\\s+شه', 'قفل\\s+بشه', 'قفل', 'توش\\s+بذاره?', 'توش\\s+بزاره?', 'کنار\\s+بذاره?', 'کنار\\s+بزاره?',
            'تعریف\\s+کنه?', 'ایجاد\\s+کنه?', 'ثبت\\s+کنه?', 'اضافه\\s+کنه?', 'بسازه?', 'بذاره?', 'بزاره?', 'بریزه?', 'بزنه?',
            'به\\s+اسم', 'با\\s+عنوان', 'برای', 'واسه', 'بابت', 'برام', 'بشه', 'هدف', 'جدید', 'کارت', 'باکس', 'تومان', 'تومن', 'رو', 'را', 'و', 'تو', 'توی', 'در', 'به', 'از', 'یه', 'یک'
          ];
          t = t.replace(new RegExp('(?<![آ-ی])(?:' + stops.join('|') + ')(?![آ-ی])', 'g'), ' ');
          if (textMatchedAcc && textMatchedAcc.name) {
            t = t.replace(new RegExp('(?<![آ-ی])' + normFa(textMatchedAcc.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![آ-ی])', 'g'), ' ');
          }
          t = t.replace(/\s+/g, ' ').trim();
          if (!t || t.length < 2) return isBoxIntent ? 'باکس بلوبانک' : ('هدف ' + resolvedGoalCard);
          return t;
        };

        const goals = typeof getGoals === 'function' ? getGoals().filter(g => g && g.title) : [];

        // حالت الف: اشاره به هدف موجود یا هدفِ تازه‌ساخته‌شده برای واریز/قفل کردن («از این ۲ میلیون، ۱ میلیونش رو از کارت قفل کن و تو هدف جدید بذار»)
        let existingTargetGoal = null;
        if (refersToExistingNewGoal && goals.length) {
          if (window.__lastVoiceGoalId) {
            existingTargetGoal = goals.find(g => g.id === window.__lastVoiceGoalId) || null;
          }
          if (!existingTargetGoal && nums.length >= 2) {
            existingTargetGoal = goals.find(g => Math.abs((Number(g.target) || 0) - Math.round(nums[0])) < 1000) || null;
          }
          if (!existingTargetGoal) existingTargetGoal = goals[goals.length - 1];
        } else if (!wantsNewGoal && wantsDepositOrLock && goals.length) {
          existingTargetGoal = _findPhoneticEntity(orig, goals, g => g.title) || (goals.length === 1 ? goals[0] : null);
        }

        if (existingTargetGoal && wantsDepositOrLock && payAmt > 0) {
          const prevSaved = Number(existingTargetGoal.savedAmount) || 0;
          const target = Number(existingTargetGoal.target) || 0;
          const newSaved = prevSaved + payAmt;
          const remAfter = Math.max(0, target - newSaved);
          const pct = target > 0 ? Math.min(100, (newSaved / target) * 100) : 100;
          const lockFlag = wantsLock ? 1 : (existingTargetGoal.locked ? 1 : 0);
          const lockCard = textMatchedAcc ? textMatchedAcc.name : (existingTargetGoal.card || resolvedGoalCard);
          const isBoxGoal = existingTargetGoal.mode === 'box';
          const noteParts = [];
          if (lockFlag) noteParts.push('' + fmt(Math.min(target || newSaved, newSaved)) + ' ت از کارت «' + lockCard + '» قفل می‌شود');
          noteParts.push(remAfter > 0 ? ('مانده تا سقف (' + fmtShortToman(target) + '): ' + fmt(remAfter) + ' ت') : 'به سقف هدف رسیدی ');
          return _renderPartialSettlementCard({
            badgeText: lockFlag ? 'واریز و قفل در هدف' : (remAfter === 0 ? 'تکمیل هدف!' : 'واریز به هدف'),
            badgeCls: 'purple',
            entityName: existingTargetGoal.title + (isBoxGoal ? ' (باکس بلوبانک)' : ''),
            prevAmt: prevSaved,
            paidAmt: payAmt,
            newRem: newSaved,
            prevLbl: 'ذخیره قبلی',
            deltaLbl: lockFlag ? 'قفل و واریز' : 'واریزی',
            remLbl: 'ذخیره جدید',
            isPositiveDelta: true,
            pctPaid: pct,
            subNote: noteParts.join(' • '),
            ctaLabel: lockFlag ? ('تایید و قفل ' + fmt(payAmt) + ' تومان در هدف') : ('تایید و افزودن ' + fmt(payAmt) + ' تومان'),
            ctaCode: 'execGoalDeposit:' + existingTargetGoal.id + ':' + payAmt + ':' + lockFlag + ':' + encodeURIComponent(lockCard),
            ctaCls: 'emerald'
          });
        }

        // حالت ب: ساخت هدف جدید (ساده، وصل به باکس بلوبانک، یا همراه با قفل مبلغ اولیه در همان جمله)
        if ((wantsNewGoal || isBoxIntent) && nums.length >= 1) {
          let targetAmt = Math.round(nums[0]);
          let initialSaved = 0;
          if (nums.length >= 2 && (wantsLock || wantsDepositOrLock)) {
            targetAmt = Math.round(Math.max(nums[0], nums[1]));
            initialSaved = Math.round(Math.min(nums[0], nums[1]));
          } else if (nums.length === 1 && wantsLock && !isBoxIntent && /(?:قفل\s*کن|از\s*کارت)/.test(orig)) {
            targetAmt = Math.round(nums[0]);
          }
          if (targetAmt > 0) {
            const gTitle = extractGoalTitle();
            const gMode = isBoxIntent ? 'box' : 'card';
            const shouldLock = !!(wantsLock || initialSaved > 0);
            const gLockBasis = gMode === 'box' ? 'saved' : (initialSaved > 0 ? 'saved' : 'target');
            const gLockAmt = (shouldLock && gMode !== 'box' && gLockBasis === 'saved') ? Math.min(targetAmt, initialSaved) : 0;
            const lockedPreview = shouldLock
              ? (gMode === 'box' ? initialSaved : (gLockBasis === 'saved' ? gLockAmt : targetAmt))
              : 0;
            const payload = encodeURIComponent(JSON.stringify({
              t: gTitle, tgt: targetAmt, m: gMode, c: resolvedGoalCard,
              sv: initialSaved, lk: shouldLock, lb: gLockBasis, la: gLockAmt
            }));
            const modeLabel = gMode === 'box' ? ('باکس بلوبانک (' + resolvedGoalCard + ')') : ('کارت ' + resolvedGoalCard);
            const targetSvg = '<svg class="vc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
            const html =
              '<div class="vc-card">' +
                '<div class="vc-top">' +
                  '<span class="vc-badge purple">' + targetSvg + ' ' + (gMode === 'box' ? 'هدف باکس بلوبانک' : 'هدف پس‌انداز جدید') + '</span>' +
                  '<span class="vc-entity-name">' + escapeHtml(gTitle) + '</span>' +
                '</div>' +
                '<div class="vc-hero-val">' + fmt(targetAmt) + '<span class="vc-unit">تومان</span></div>' +
                '<div class="vc-delta-grid cols-2">' +
                  '<div class="vc-stat-cell"><span class="vc-stat-lbl">متصل به</span><span class="vc-stat-num" style="direction:rtl;">' + escapeHtml(modeLabel) + '</span></div>' +
                  (initialSaved > 0
                    ? '<div class="vc-stat-cell"><span class="vc-stat-lbl">قفل اولیه</span><span class="vc-stat-num pos">' + fmt(initialSaved) + ' ت</span></div>'
                    : '<div class="vc-stat-cell"><span class="vc-stat-lbl">وضعیت قفل</span><span class="vc-stat-num" style="direction:rtl;">' + (shouldLock ? 'قفل‌شده' : 'آزاد') + '</span></div>') +
                '</div>' +
                (lockedPreview > 0 ? '<div class="calc-insight-line">مبلغ ' + fmt(lockedPreview) + ' تومان از قابل‌خرج کارت «' + escapeHtml(resolvedGoalCard) + '» قفل می‌شود.</div>' : (gMode === 'box' ? '<div class="calc-insight-line">متصل به باکس بلوبانک؛ هر زمان می‌توانی مبلغی از کارت در آن قفل کنی.</div>' : '')) +
                '<button type="button" class="vc-primary-btn emerald" onclick="runVoiceQaAction(\'' + escJsAttr('execGoalCreate:' + payload) + '\')">' +
                  escapeHtml(initialSaved > 0 ? ('تایید، ساخت هدف و قفل ' + fmt(initialSaved) + ' تومان') : ('تایید و ساخت هدف «' + gTitle + '»')) +
                '</button>' +
              '</div>';
            return {
              kind: 'qa',
              answer: 'ساخت هدف «' + gTitle + '» (' + fmt(targetAmt) + ' ت)',
              html,
              actions: []
            };
          }
        }
      }

      // ---------- 3) دریافتی جزئی از کارفرما (با تطبیق فونتیک: «ماه بی ماساژ» -> «ماوی ماساژ») ----------
      const isClientReceiveIntent = payAmt > 0 && /(?:واریز\s*کرد|بهم\s*داد|به\s*من\s*داد|داد|پرداخت\s*کرد|ریخت|گرفتم|دریافت\s*کردم|از\s*طلب|بابت\s*طلب|از\s*حساب|کم\s*(?:کن|شه|بشه|شود)|کسر\s*(?:کن|شه|بشه|شود)|تسویه)/.test(orig)
        && !/(?:به\s*.*\s*قرض|وام|قسط|اجاره|ویرایش|حذف|انتقال)/.test(orig);
      if (isClientReceiveIntent && Array.isArray(state.clients) && state.clients.length) {
        const owedClients = state.clients.filter(c => Number(c.balance) > 0);
        const matchedClientObj = _findPhoneticEntity(orig, owedClients, c => c.name);
        if (!matchedClientObj) {
          const anyClientObj = _findPhoneticEntity(orig, state.clients, c => c.name);
          if (anyClientObj && Number(anyClientObj.balance) <= 0) {
            return { kind: 'qa', answer: 'مانده طلب «' + anyClientObj.name + '» در حال حاضر صفر است؛ مبلغی برای کسر وجود ندارد.', actions: [{ label: 'کارفرماها', code: 'openClients' }] };
          }
        }
        if (matchedClientObj) {
          const prevBal = Number(matchedClientObj.balance) || 0;
          let actualPaid = payAmt;
          if (nums.length >= 2) {
            const nonPrev = nums.filter(n => Math.abs(n - prevBal) > 100);
            if (nonPrev.length) actualPaid = Math.round(nonPrev[nonPrev.length - 1]);
          }
          const newRem = Math.max(0, prevBal - actualPaid);
          const pct = prevBal > 0 ? Math.min(100, (actualPaid / prevBal) * 100) : 100;
          return _renderPartialSettlementCard({
            badgeText: newRem === 0 ? 'تسویه کامل کارفرما' : 'دریافتی از کارفرما',
            badgeCls: 'emerald',
            entityName: matchedClientObj.name,
            prevAmt: prevBal,
            paidAmt: actualPaid,
            newRem,
            prevLbl: 'طلب قبلی',
            deltaLbl: 'واریزی',
            remLbl: 'مانده طلب',
            pctPaid: pct,
            selectedCard: useCard,
            showCardPicker: true,
            ctaLabel: 'تایید و ثبت ' + fmt(actualPaid) + ' تومان',
            ctaCode: 'execPartialClient:' + matchedClientObj.id + ':' + actualPaid + ':' + encodeURIComponent(useCard),
            ctaCls: 'emerald'
          });
        }
      }

      // ---------- 4) تسویه جزئی قرض / بدهی / طلب شخصی ----------
      const isDebtPartialIntent = payAmt > 0 && /(?:داد|بهم\s*داد|پس\s*داد|پس\s*دادم|پرداخت\s*کرد|پرداخت\s*کردم|واریز\s*کرد|گرفتم|کم\s*(?:کن|شه|بشه|شود)|کسر\s*(?:کن|شه|بشه|شود)|از\s*بدهی|از\s*طلب|از\s*قرض|از\s*حساب)/.test(orig)
        && !/(?:قرض\s*دادم|قرض\s*گرفتم|قسط|وام|ویرایش|حذف)/.test(orig);
      if (isDebtPartialIntent && typeof getDebts === 'function') {
        const openDebts = getDebts().filter(d => !d.settled && Number(d.amount) > 0);
        if (openDebts.length) {
          const debtGroups = groupDebtsByPerson(getDebts()).filter(g => g.openItems.length > 0 && g.net !== 0);
          const matchedGroup = _findPhoneticEntity(orig, debtGroups, g => g.name);
          if (matchedGroup) {
            const prevAmt = Math.abs(matchedGroup.net);
            let actualPaid = payAmt;
            if (nums.length >= 2) {
              const nonPrev = nums.filter(n => Math.abs(n - prevAmt) > 100);
              if (nonPrev.length) actualPaid = Math.round(nonPrev[nonPrev.length - 1]);
            }
            const newRem = Math.max(0, prevAmt - actualPaid);
            const isOwedToMe = matchedGroup.net > 0;
            const pct = prevAmt > 0 ? Math.min(100, (actualPaid / prevAmt) * 100) : 100;
            const debtCard = matchedAcc || (matchedGroup.openItems[0] && matchedGroup.openItems[0].card) || useCard;
            return _renderPartialSettlementCard({
              badgeText: newRem === 0 ? 'تسویه کامل حساب' : (isOwedToMe ? 'دریافت جزئی طلب' : 'پرداخت جزئی بدهی'),
              badgeCls: isOwedToMe ? 'emerald' : 'amber',
              entityName: matchedGroup.name,
              prevAmt,
              paidAmt: actualPaid,
              newRem,
              prevLbl: isOwedToMe ? 'طلب قبلی' : 'بدهی قبلی',
              deltaLbl: isOwedToMe ? 'دریافتی' : 'پرداختی',
              remLbl: 'مانده جدید',
              pctPaid: pct,
              selectedCard: debtCard,
              showCardPicker: true,
              ctaLabel: 'تایید و ثبت ' + fmt(actualPaid) + ' تومان',
              ctaCode: 'execPartialPersonDebt:' + encodeURIComponent(matchedGroup.key) + ':' + actualPaid + ':' + encodeURIComponent(debtCard),
              ctaCls: isOwedToMe ? 'emerald' : ''
            });
          }
          const matchedDebt = _findPhoneticEntity(orig, openDebts, d => d.person);
          if (matchedDebt) {
            const prevAmt = Number(matchedDebt.amount) || 0;
            let actualPaid = payAmt;
            if (nums.length >= 2) {
              const nonPrev = nums.filter(n => Math.abs(n - prevAmt) > 100);
              if (nonPrev.length) actualPaid = Math.round(nonPrev[nonPrev.length - 1]);
            }
            const newRem = Math.max(0, prevAmt - actualPaid);
            const isOwedToMe = matchedDebt.type === 'owed_to_me';
            const pct = prevAmt > 0 ? Math.min(100, (actualPaid / prevAmt) * 100) : 100;
            const debtCard = matchedAcc || matchedDebt.card || useCard;
            return _renderPartialSettlementCard({
              badgeText: newRem === 0 ? 'تسویه کامل حساب' : (isOwedToMe ? 'دریافت جزئی طلب' : 'پرداخت جزئی بدهی'),
              badgeCls: isOwedToMe ? 'emerald' : 'amber',
              entityName: matchedDebt.person,
              prevAmt,
              paidAmt: actualPaid,
              newRem,
              prevLbl: isOwedToMe ? 'طلب قبلی' : 'بدهی قبلی',
              deltaLbl: isOwedToMe ? 'دریافتی' : 'پرداختی',
              remLbl: 'مانده جدید',
              pctPaid: pct,
              selectedCard: debtCard,
              showCardPicker: true,
              ctaLabel: 'تایید و ثبت ' + fmt(actualPaid) + ' تومان',
              ctaCode: 'execPartialDebt:' + matchedDebt.id + ':' + actualPaid + ':' + encodeURIComponent(debtCard),
              ctaCls: isOwedToMe ? 'emerald' : ''
            });
          }
        }
      }

      // ---------- 5) محاسبات جمع و تفریق روی قسط‌ها، اشتراک‌ها، اهداف، طلب‌ها و بدهی‌ها ----------
      const isSummaryQuery = /(?:جمع|مجموع|(?:^|\s)کل(?:\s|$)|چقدر|چقد|چند|تفاوت|اختلاف|چقدر\s*مونده|باقی\s*مانده|باقیمانده|در\s*سال|سالانه|مانده)/.test(orig) && !/(?:دلار|یورو|usd|eur|روز\s*\d)/i.test(toEn(orig));
      if (isSummaryQuery) {
        const curM = monthKeyFromDate(todayJalali());
        const wantsBills = /(?:قسط|اقساط|وام)/.test(orig);
        const wantsSubs = /(?:اشتراک|سرویس)/.test(orig);
        const wantsGoals = /(?:هدف|اهداف)/.test(orig);
        const wantsReceivables = /(?:طلب|طلبکار|کارفرما)/.test(orig);
        const wantsDebts = /(?:بدهی|بدهکار|قرض)/.test(orig);

        // 5a) مانده اهداف پس‌انداز («چقدر مونده تا هدف سفر؟» / «جمع اهدافم چقدره؟»)
        if (wantsGoals && typeof getGoals === 'function') {
          const goals = getGoals().filter(g => g && Number(g.target) > 0);
          const specificGoal = _findPhoneticEntity(orig, goals, g => g.title);
          if (specificGoal) {
            const target = Number(specificGoal.target) || 0;
            const saved = Number(specificGoal.savedAmount) || 0;
            const rem = Math.max(0, target - saved);
            const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;
            window.__lastCalcAmount = rem;
            const ltr = fmt(target) + ' − ' + fmt(saved) + ' = ' + fmt(rem);
            const html =
              '<div class="vc-card">' +
                '<div class="vc-top"><span class="vc-badge purple">مانده هدف</span><span class="vc-entity-name">' + escapeHtml(specificGoal.title) + '</span></div>' +
                '<div class="vc-delta-grid">' +
                  '<div class="vc-stat-cell"><span class="vc-stat-lbl">سقف هدف</span><span class="vc-stat-num">' + fmt(target) + '</span></div>' +
                  '<div class="vc-stat-cell"><span class="vc-stat-lbl">ذخیره‌شده</span><span class="vc-stat-num pos">' + fmt(saved) + '</span></div>' +
                  '<div class="vc-stat-cell"><span class="vc-stat-lbl">مانده</span><span class="vc-stat-num acc">' + fmt(rem) + '</span></div>' +
                '</div>' +
                '<div class="vc-prog-wrap"><div class="vc-prog-track"><div class="vc-prog-fill" style="width:' + pct + '%;"></div></div><span class="vc-prog-pct">' + toFa(pct) + '٪</span></div>' +
                '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltr) + '</div>' +
              '</div>';
            return { kind: 'qa', answer: 'مانده تا هدف «' + specificGoal.title + '»: ' + fmt(rem) + ' تومان', html, actions: [{ label: 'صفحه اهداف', code: 'openPlan' }, { label: 'کپی', code: 'copyAmt:' + rem }] };
          }
          const totTarget = goals.reduce((s, g) => s + (Number(g.target) || 0), 0);
          const totSaved = goals.reduce((s, g) => s + (Number(g.savedAmount) || 0), 0);
          const totRem = Math.max(0, totTarget - totSaved);
          window.__lastCalcAmount = totRem;
          const ltr = fmt(totTarget) + ' − ' + fmt(totSaved) + ' = ' + fmt(totRem);
          const html =
            '<div class="vc-card">' +
              '<div class="vc-top"><span class="vc-badge purple">جمع کل اهداف</span><div class="vc-hero-val">' + fmt(totRem) + '<span class="vc-unit">تومان مانده</span></div></div>' +
              '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltr) + '</div>' +
              '<div class="calc-insight-line">ذخیره‌شده: ' + fmt(totSaved) + ' ت از ' + fmt(totTarget) + ' ت (' + toFa(goals.length) + ' هدف)</div>' +
            '</div>';
          return { kind: 'qa', answer: 'مانده کل اهداف: ' + fmt(totRem) + ' تومان', html, actions: [{ label: 'صفحه اهداف', code: 'openPlan' }, { label: 'کپی', code: 'copyAmt:' + totRem }] };
        }

        // 5b) جمع قسط‌ها + اشتراک‌ها
        if (wantsBills || wantsSubs) {
          const activeBills = typeof getLockedBills === 'function' ? getLockedBills().filter(b => !billIsFinished(b)) : [];
          const billsRem = activeBills.reduce((s, b) => s + billRemainingForMonth(b, curM), 0);
          const subsTot = typeof getSubsTotalsToman === 'function' ? (getSubsTotalsToman().monthly || 0) : 0;

          if (wantsBills && wantsSubs) {
            const sumAll = billsRem + subsTot;
            window.__lastCalcAmount = sumAll;
            const ltr = fmt(billsRem) + ' + ' + fmt(subsTot) + ' = ' + fmt(sumAll);
            const html =
              '<div class="vc-card">' +
                '<div class="vc-top"><span class="vc-badge purple">جمع قسط و اشتراک</span><div class="vc-hero-val">' + fmt(sumAll) + '<span class="vc-unit">تومان</span></div></div>' +
                '<div class="vc-sub-list">' +
                  '<div class="vc-sub-row"><span>مانده اقساط این ماه (' + toFa(activeBills.length) + ')</span><span class="vc-sub-val">' + fmt(billsRem) + ' ت</span></div>' +
                  '<div class="vc-sub-row"><span>اشتراک‌های فعال ماهانه</span><span class="vc-sub-val">' + fmt(subsTot) + ' ت</span></div>' +
                '</div>' +
                '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltr) + '</div>' +
                '<div class="calc-insight-line">جمع سالانه اشتراک‌ها: ' + fmt(subsTot * 12) + ' ت</div>' +
              '</div>';
            return { kind: 'qa', answer: 'جمع قسط‌ها و اشتراک‌ها: ' + fmt(sumAll) + ' تومان', html, actions: [{ label: 'مشاهده اقساط', code: 'openPlan' }, { label: 'اشتراک‌ها', code: 'openSubs' }, { label: 'کپی', code: 'copyAmt:' + sumAll }] };
          }
          if (wantsBills && !wantsSubs) {
            window.__lastCalcAmount = billsRem;
            const unpaidList = activeBills.filter(b => billRemainingForMonth(b, curM) > 0);
            const rowsHtml = unpaidList.slice(0, 4).map(b =>
              '<div class="vc-sub-row"><span>' + escapeHtml(b.title || 'قسط') + '</span><span class="vc-sub-val">' + fmt(billRemainingForMonth(b, curM)) + ' ت</span></div>'
            ).join('');
            const html =
              '<div class="vc-card">' +
                '<div class="vc-top"><span class="vc-badge amber">مانده اقساط این ماه</span><div class="vc-hero-val">' + fmt(billsRem) + '<span class="vc-unit">تومان</span></div></div>' +
                (rowsHtml ? '<div class="vc-sub-list">' + rowsHtml + '</div>' : '<div class="calc-insight-line">همه اقساط این ماه تسویه شده </div>') +
              '</div>';
            return { kind: 'qa', answer: 'مانده اقساط این ماه: ' + fmt(billsRem) + ' تومان', html, actions: [{ label: 'صفحه اقساط', code: 'openPlan' }, { label: 'کپی', code: 'copyAmt:' + billsRem }] };
          }
          if (wantsSubs && !wantsBills) {
            const annual = subsTot * 12;
            const showAnnual = /(?:سال|سالانه|۱۲\s*ماه)/.test(orig);
            const heroV = showAnnual ? annual : subsTot;
            window.__lastCalcAmount = heroV;
            const ltr = fmt(subsTot) + ' × ۱۲ = ' + fmt(annual);
            const html =
              '<div class="vc-card">' +
                '<div class="vc-top"><span class="vc-badge purple">' + (showAnnual ? 'اشتراک سالانه' : 'اشتراک ماهانه') + '</span><div class="vc-hero-val">' + fmt(heroV) + '<span class="vc-unit">تومان</span></div></div>' +
                '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltr) + '</div>' +
                '<div class="calc-insight-line">ماهانه ' + fmt(subsTot) + ' ت • سالانه ' + fmt(annual) + ' ت</div>' +
              '</div>';
            return { kind: 'qa', answer: 'جمع اشتراک‌ها: ' + fmt(heroV) + ' تومان', html, actions: [{ label: 'مشاهده اشتراک‌ها', code: 'openSubs' }, { label: 'کپی', code: 'copyAmt:' + heroV }] };
          }
        }

        // 5c) جمع طلب‌ها و بدهی‌ها و تفاوت خالص
        if (wantsReceivables || wantsDebts) {
          const clientOwed = (state.clients || []).filter(c => Number(c.balance) > 0).reduce((s, c) => s + Number(c.balance), 0);
          const openDebts = typeof getDebts === 'function' ? getDebts().filter(d => !d.settled) : [];
          const personalOwedToMe = openDebts.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + (Number(d.amount) || 0), 0);
          const personalOwedByMe = openDebts.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + (Number(d.amount) || 0), 0);
          const totalRec = clientOwed + personalOwedToMe;
          const net = totalRec - personalOwedByMe;

          const isNet = (wantsReceivables && wantsDebts) || /(?:تفاوت|اختلاف|خالص)/.test(orig);
          const heroV = isNet ? net : (wantsReceivables ? totalRec : personalOwedByMe);
          window.__lastCalcAmount = Math.abs(heroV);
          const ltr = fmt(totalRec) + ' − ' + fmt(personalOwedByMe) + ' = ' + (net < 0 ? '−' : '') + fmt(Math.abs(net));
          const html =
            '<div class="vc-card">' +
              '<div class="vc-top"><span class="vc-badge ' + (heroV >= 0 ? 'emerald' : 'amber') + '">' + (isNet ? 'خالص طلب و بدهی' : (wantsReceivables ? 'جمع کل طلب‌ها' : 'جمع کل بدهی‌ها')) + '</span><div class="vc-hero-val">' + (heroV < 0 ? '−' : '') + fmt(Math.abs(heroV)) + '<span class="vc-unit">تومان</span></div></div>' +
              '<div class="vc-delta-grid">' +
                '<div class="vc-stat-cell"><span class="vc-stat-lbl">طلب کارفرما</span><span class="vc-stat-num pos">' + fmt(clientOwed) + '</span></div>' +
                '<div class="vc-stat-cell"><span class="vc-stat-lbl">طلب شخصی</span><span class="vc-stat-num pos">' + fmt(personalOwedToMe) + '</span></div>' +
                '<div class="vc-stat-cell"><span class="vc-stat-lbl">بدهی‌ها</span><span class="vc-stat-num neg">' + fmt(personalOwedByMe) + '</span></div>' +
              '</div>' +
              (isNet ? '<div class="calc-formula-ltr" dir="ltr">' + escapeHtml(ltr) + '</div>' : '') +
            '</div>';
          return { kind: 'qa', answer: 'خالص طلب و بدهی: ' + fmt(Math.abs(heroV)) + ' تومان', html, actions: [{ label: 'کارفرماها', code: 'openClients' }, { label: 'کپی', code: 'copyAmt:' + Math.abs(heroV) }] };
        }
      }

      return null;
    }

    function parseVoiceCalculator(rawTxt) {
      if (!rawTxt || window.__inCalcFollowup) return null;
      const orig = normFa(rawTxt).trim();
      const s0 = _persianWordsToDigits(orig);

      // Guard: skip Jalali dates and 16-digit card numbers
      if (/^\s*1[34]\d{2}[\/\-.]\d{1,2}[\/\-.]\d{1,2}\s*$/.test(s0)) return null;
      if (/\b\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}\b/.test(s0)) return null;
      // Guard: skip overtime time-range commands ("اضافه کار ... از ساعت 14 تا 17:30") so "14 تا 17" is never parsed as 14 * 17
      if (/(?:اضافه\s*کار|اضافه‌کار|اضافه\s*کاری|اضافه‌کاری)/.test(s0)) return null;

      // 0) Follow-up execution on last calculated amount («همین رو خرج کافه از بلو بزن», «اینو قرض به علی بزن», «همین رو خرج بزن»)
      const hasLastRef = window.__lastCalcAmount > 0 && /(?:همین|این\s*مبلغ|اینو|نتیجه|مبلغ\s*قبلی)/.test(s0);
      if (hasLastRef) {
        const lastA = window.__lastCalcAmount;
        const isMathFollow = /(?:درصد|تقسیم|ضرب|به\s*علاوه|بعلاوه|به\s*اضافه|منهای|منها|تخفیف|مالیات|[+\-*/×÷%])/.test(s0);
        if (!isMathFollow) {
          // Check if user gave rich details (category, card, client, person, date, etc.) -> delegate to full voice parser!
          const stripped = s0
            .replace(/(?:همین\s*رو|همینو|همین|این\s*مبلغ\s*رو|این\s*مبلغ|اینو|نتیجه\s*رو|نتیجه|مبلغ\s*قبلی\s*رو|مبلغ\s*قبلی)/g, '')
            .replace(/(?:ثبت\s*کن|بزن|بذار|بزار|اضافه\s*کن|انجام\s*بده|کن|رو|را|به\s*عنوان|خرج|هزینه|خرید|پرداخت|درآمد|واریز|دریافت|انتقال|بده|کارت\s*به\s*کارت|قسط|یادآور|یادآوری|قرض|دنگ|بدهی|طلب)/g, '')
            .replace(/\s+/g, ' ').trim();

          if (stripped.length >= 2) {
            const expanded = orig.replace(/(?:همین\s*رو|همینو|همین|این\s*مبلغ\s*رو|این\s*مبلغ|اینو|نتیجه\s*رو|نتیجه|مبلغ\s*قبلی\s*رو|مبلغ\s*قبلی)/g, String(lastA) + ' تومان ');
            window.__inCalcFollowup = true;
            try {
              const delegated = parseSingleVoiceClause(expanded);
              if (delegated) return delegated;
            } finally {
              window.__inCalcFollowup = false;
            }
          }

          // Short generic follow-up -> open exact prefilled sheet
          if (/(?:خرج|هزینه|خرید|پرداخت)/.test(s0)) {
            setTimeout(() => runVoiceQaAction('calcTx:expense:' + lastA), 60);
            return { kind: 'qa', answer: 'فرم هزینه با مبلغ ' + fmt(lastA) + ' تومان باز شد.' };
          }
          if (/(?:درآمد|واریز|دریافت)/.test(s0)) {
            setTimeout(() => runVoiceQaAction('calcTx:income:' + lastA), 60);
            return { kind: 'qa', answer: 'فرم درآمد با مبلغ ' + fmt(lastA) + ' تومان باز شد.' };
          }
          if (/(?:انتقال|کارت\s*به\s*کارت)/.test(s0)) {
            setTimeout(() => runVoiceQaAction('calcTransfer:' + lastA), 60);
            return { kind: 'qa', answer: 'فرم انتقال با مبلغ ' + fmt(lastA) + ' تومان باز شد.' };
          }
          if (/(?:قسط|یادآور|یادآوری)/.test(s0)) {
            setTimeout(() => runVoiceQaAction('calcReminder:' + lastA), 60);
            return { kind: 'qa', answer: 'فرم یادآور مالی با مبلغ ' + fmt(lastA) + ' تومان باز شد.' };
          }
          if (/(?:قرض|دنگ|بدهی|طلب)/.test(s0)) {
            setTimeout(() => runVoiceQaAction('calcDebt:' + lastA), 60);
            return { kind: 'qa', answer: 'فرم قرض و دنگ با مبلغ ' + fmt(lastA) + ' تومان باز شد.' };
          }
        }
      }

      // Detect math / calculator / what-if intent
      const hasStrongMathOp = /[+*×÷/%]|\d\s*[−-]\s*\d|(?:به\s*علاوه|بعلاوه|به\s*اضافه|با\s*اضافه|جمع\s*کن\s*با|جمع\s*با|منهای|منها|کم\s*کن\s*از|کسر\s*کن\s*از|ازش\s*کم\s*کن|ضربدر|ضرب\s*در|ضرب\s*کن\s*در|تقسیم\s*بر|تقسیم\s*به|تقسیم\s*کن\s*بر|قسمت\s*بر|درصد|بین\s*\d+\s*نفر|\d+\s*تا\s*\d+)/.test(s0);
      const hasWhatIf = /(?:اگه|اگر|با\s*کسر).*(?:خرج\s*کنم|بدم|کم\s*کنم|بخرم).*(?:چقدر|چند|میمونه|می‌مونه|باقی)/.test(s0)
        || /(?:نصف|یک\s*سوم|یک\s*چهارم|دوبرابر|دو\s*برابر|سه\s*برابر).*(?:موجودیم|قابل\s*خرجم|مانده\s*امروز|همین|نتیجه)/.test(s0);

      if (!hasStrongMathOp && !hasWhatIf) return null;

      const totalBal = typeof getActiveTotalBalance === 'function' ? getActiveTotalBalance() : 0;
      const totalLocked = typeof getTotalLockedThisMonth === 'function' ? getTotalLockedThisMonth() : 0;
      const spendable = Math.max(0, totalBal - totalLocked);

      // 1) "اگه X خرج کنم چقدر میمونه؟"
      const whatIfM = s0.match(/(?:اگه|اگر|با\s*کسر)\s+(.+?)\s+(?:خرج\s*کنم|بدم|کم\s*کنم|بخرم)/);
      if (whatIfM && /(?:چقدر|چند|میمونه|می‌مونه|باقی)/.test(s0)) {
        const subAmt = _parseVoiceCalcNumberToken(whatIfM[1]);
        if (Number.isFinite(subAmt) && subAmt > 0) {
          const base = /موجودیم|کل\s*موجودی/.test(s0) ? totalBal : spendable;
          const rem = base - subAmt;
          const lbl = /موجودیم|کل\s*موجودی/.test(s0) ? 'موجودی کل' : 'قابل خرج';
          return _buildVoiceCalcAnalysis(rem, _formatLtrFormula(base + ' - ' + subAmt, rem), 'مانده ' + lbl);
        }
      }

      // 2) Fractions of live balance ("نصف موجودیم", "یک سوم قابل خرجم")
      const fracM = s0.match(/(نصف|یک\s*سوم|یک\s*چهارم|دوبرابر|دو\s*برابر|سه\s*برابر)\s*(?:از\s*)?(موجودیم|کل\s*موجودی|موجودی\s*کل|قابل\s*خرجم|موجودی\s*قابل\s*خرج|مانده\s*امروز|همین|نتیجه)/);
      if (fracM) {
        const multMap = { 'نصف': 0.5, 'یک سوم': 1/3, 'یک چهارم': 0.25, 'دوبرابر': 2, 'دو برابر': 2, 'سه برابر': 3 };
        const fk = fracM[1].replace(/\s+/g, ' ');
        const mult = multMap[fk] || 0.5;
        const base = _parseVoiceCalcNumberToken(fracM[2]);
        if (Number.isFinite(base) && base > 0) {
          const res = base * mult;
          const divLbl = mult < 1 ? (base + ' / ' + Math.round(1/mult)) : (base + ' * ' + mult);
          return _buildVoiceCalcAnalysis(res, _formatLtrFormula(divLbl, res), '');
        }
      }

      // Clean filler words
      let clean = s0
        .replace(/(?:لطفاً|لطفا|برام|بگو|حساب\s*کن|محاسبه\s*کن|ماشین\s*حساب|چقدر\s*میشه|چقد\s*میشه|چند\s*میشه|میشه\s*چقدر|میشه\s*چند|چقدره|چنده|چقدر\s*است|چند\s*است|چقدر|چقد|میشه|میشود|بشه|بکن|کن|بزن|کلا|جمعاً|کلش|تقریبا|تقریباً|دیگه|\?|؟)/g, ' ')
        .replace(/\s+/g, ' ').trim();

      // Prepend last calculated amount for chained math ("تقسیم بر ۲", "ضربدر ۳", "۲۰ درصدش", "به علاوه ۵۰۰ هزار")
      if (window.__lastCalcAmount > 0) {
        if (/^(?:تقسیم\s*بر|تقسیم\s*به|ضربدر|ضرب\s*در|به\s*علاوه|بعلاوه|به\s*اضافه|منهای|منها|[+\-−*/×÷])/.test(clean)) {
          clean = String(window.__lastCalcAmount) + ' ' + clean;
        } else if (/^(\d+(?:\.\d+)?)\s*(?:درصدش|%\s*ش)/.test(clean)) {
          clean = clean.replace(/(?:درصدش|%\s*ش)/, ' درصد ' + String(window.__lastCalcAmount));
        }
      }

      // 3) Split per-person: "۵ میلیون بین ۴ نفر" / "دنگ ۳ میلیون و ۲۰۰ بین ۴ نفر"
      const splitM = clean.match(/(?:دنگ\s*)?(.+?)\s*(?:بین|تقسیم\s*بر|تقسیم\s*به|÷|\/)\s*(\d+(?:\.\d+)?)\s*نفر/);
      if (splitM) {
        const tot = _parseVoiceCalcNumberToken(splitM[1]);
        const ppl = parseFloat(splitM[2]);
        if (Number.isFinite(tot) && tot > 0 && Number.isFinite(ppl) && ppl > 0) {
          const each = tot / ppl;
          return _buildVoiceCalcAnalysis(each, _formatLtrFormula(Math.round(tot) + ' / ' + ppl, each), 'سهم هر نفر از ' + toFa(ppl) + ' نفر');
        }
      }

      // 4) Percentages: discount / tax / plain %
      let discP = NaN, discBase = NaN;
      let dm = clean.match(/(\d+(?:\.\d+)?)\s*(?:درصد|%)\s*تخفیف\s*(?:روی|از|برای)?\s*(.+)/);
      if (dm) { discP = parseFloat(dm[1]); discBase = _parseVoiceCalcNumberToken(dm[2]); }
      if (!Number.isFinite(discBase)) {
        dm = clean.match(/(.+?)\s*(?:با|منهای|منها|−|-)\s*(\d+(?:\.\d+)?)\s*(?:درصد|%)\s*(?:تخفیف)?$/);
        if (dm && /(?:تخفیف|منهای|منها|−|-)/.test(clean)) { discBase = _parseVoiceCalcNumberToken(dm[1]); discP = parseFloat(dm[2]); }
      }
      if (Number.isFinite(discP) && Number.isFinite(discBase) && discBase > 0) {
        const diff = discBase * (discP / 100);
        const finalV = discBase - diff;
        return _buildVoiceCalcAnalysis(finalV, _formatLtrFormula(Math.round(discBase) + ' - ' + Math.round(diff), finalV), 'تخفیف ' + toFa(discP) + '٪: ' + fmt(Math.round(diff)) + ' ت');
      }

      let taxP = NaN, taxBase = NaN;
      let tm = clean.match(/(.+?)\s*(?:با|به\s*علاوه|بعلاوه|به\s*اضافه|\+)\s*(\d+(?:\.\d+)?)\s*(?:درصد|%)\s*(?:مالیات|ارزش\s*افزوده|سود|کارمزد)?$/);
      if (tm) { taxBase = _parseVoiceCalcNumberToken(tm[1]); taxP = parseFloat(tm[2]); }
      if (!Number.isFinite(taxBase)) {
        tm = clean.match(/(\d+(?:\.\d+)?)\s*(?:درصد|%)\s*(?:مالیات|ارزش\s*افزوده|سود|کارمزد)\s*(?:روی|از|برای)?\s*(.+)/);
        if (tm) { taxP = parseFloat(tm[1]); taxBase = _parseVoiceCalcNumberToken(tm[2]); }
      }
      if (Number.isFinite(taxP) && Number.isFinite(taxBase) && taxBase > 0) {
        const add = taxBase * (taxP / 100);
        const finalV = taxBase + add;
        return _buildVoiceCalcAnalysis(finalV, _formatLtrFormula(Math.round(taxBase) + ' + ' + Math.round(add), finalV), 'افزوده ' + toFa(taxP) + '٪: ' + fmt(Math.round(add)) + ' ت');
      }

      const pm = clean.match(/(\d+(?:\.\d+)?)\s*(?:درصد|%)\s*(?:از|روی)?\s*(.+)/);
      if (pm) {
        const pVal = parseFloat(pm[1]);
        const base = _parseVoiceCalcNumberToken(pm[2]);
        if (Number.isFinite(pVal) && Number.isFinite(base) && base > 0) {
          const res = base * (pVal / 100);
          return _buildVoiceCalcAnalysis(res, fmt(Math.round(base)) + ' × ' + toFa(pVal) + '٪ = ' + fmt(Math.round(res)), 'مانده (' + toFa(100 - pVal) + '٪): ' + fmt(Math.round(base - res)) + ' ت');
        }
      }

      // 5) General arithmetic expression with full Persian compound-amount collapsing!
      // Step 5a: Substitute live balance variables
      let expr = clean
        .replace(/موجودیم|کل\s*موجودی|موجودی\s*کل/g, String(totalBal))
        .replace(/قابل\s*خرجم|موجودی\s*قابل\s*خرج/g, String(spendable))
        .replace(/(?:همین|نتیجه)/g, window.__lastCalcAmount > 0 ? String(window.__lastCalcAmount) : '');

      // Step 5b: Collapse ALL compound Persian monetary amounts ("سه میلیون و چهارصد و پنجاه هزار", "دو میلیون و دویست", "۲۵۰ تومن")
      expr = _collapsePersianAmountsInExpr(expr);

      // Step 5c: Replace spoken operators & "N تا M" (keep Persian prepositions in exprWithWords for Step 5d)
      const exprWithWords = expr
        .replace(/(\d+(?:\.\d+)?)\s*تا\s*(\d)/g, '$1 * $2')
        .replace(/(?:به\s*علاوه|بعلاوه|به\s*اضافه|با\s*اضافه|جمع\s*کن\s*با|جمع\s*با)/g, '+')
        .replace(/(?:منهای|منها|کم\s*کن\s*از|کسر\s*کن\s*از|ازش\s*کم\s*کن|−)/g, '-')
        .replace(/(?:ضربدر|ضرب\s*در|ضرب\s*کن\s*در|برابر|×)/g, '*')
        .replace(/(?:تقسیم\s*بر|تقسیم\s*به|تقسیم\s*کن\s*بر|قسمت\s*بر|÷)/g, '/')
        .replace(/\s+/g, ' ').trim();

      expr = exprWithWords
        .replace(/(?:تومان|تومن|تون|تومنی|ریال|عدد|دونه|دانه|ماه|روز|نفر|تایی|از|رو|را)/g, ' ')
        .replace(/\s+/g, ' ').trim();

      if (/[+\-*/]/.test(expr) && /^[\d.+\-*/()\s]+$/.test(expr)) {
        const val = _safeEvalMathExpr(expr);
        if (Number.isFinite(val)) {
          return _buildVoiceCalcAnalysis(val, _formatLtrFormula(expr, val), '');
        }
      }

      // Step 5d: v1.0.7 — Inline Math + Action sentence (preserve original verbs like «کم کن / کم شه / بزن» by using orig, not filler-stripped clean!)
      const exprOrigOps = _collapsePersianAmountsInExpr(
        orig
          .replace(/موجودیم|کل\s*موجودی|موجودی\s*کل/g, String(totalBal))
          .replace(/قابل\s*خرجم|موجودی\s*قابل\s*خرج/g, String(spendable))
      )
        .replace(/(\d+(?:\.\d+)?)\s*تا\s*(\d)/g, '$1 * $2')
        .replace(/(?:به\s*علاوه|بعلاوه|به\s*اضافه|با\s*اضافه|جمع\s*کن\s*با|جمع\s*با)/g, '+')
        .replace(/(?:منهای|منها|کم\s*کن\s*از|کسر\s*کن\s*از|ازش\s*کم\s*کن|−)/g, '-')
        .replace(/(?:ضربدر|ضرب\s*در|ضرب\s*کن\s*در|برابر|×)/g, '*')
        .replace(/(?:تقسیم\s*بر|تقسیم\s*به|تقسیم\s*کن\s*بر|قسمت\s*بر|÷)/g, '/')
        .replace(/\s+/g, ' ').trim();
      const subMathM = exprOrigOps.match(/(\d+(?:\.\d+)?(?:\s*[+\-*/]\s*\d+(?:\.\d+)?)+)/);
      if (subMathM) {
        let subExpr = subMathM[1].trim();
        const remainderTxt = exprOrigOps.replace(subMathM[1], ' ').replace(/\s+/g, ' ').trim();
        if (remainderTxt.length >= 2) {
          // Colloquial Persian shorthand scaling for additive/subtractive financial actions (e.g. "2700 - 3700 از حساب ماوی ماساژ کم شه" -> 2,700,000 - 3,700,000)
          if (/^[\d.\s+\-]+$/.test(subExpr) && /[+\-]/.test(subExpr)) {
            const rawNums = (subExpr.match(/\d+(?:\.\d+)?/g) || []).map(Number);
            const hasExplicitUnit = /(?:تومان|تومن|تون|تومنی|هزار|میلیون|ملیون|میلیارد|ریال)/.test(orig);
            const hasMillionScale = rawNums.some(n => n >= 100000);
            const allShorthand = rawNums.length >= 2 && rawNums.every(n => n >= 10 && n < 5000);
            if ((!hasExplicitUnit && allShorthand) || hasMillionScale) {
              subExpr = subExpr.replace(/\d+(?:\.\d+)?/g, tok => {
                const v = parseFloat(tok);
                return (v >= 10 && v < 5000) ? String(Math.round(v * 1000)) : tok;
              });
            }
          }
          const subVal = _safeEvalMathExpr(subExpr);
          if (Number.isFinite(subVal) && Math.abs(subVal) > 0) {
            const absVal = Math.round(Math.abs(subVal));
            window.__lastCalcAmount = absVal;
            // Reconstruct the sentence with the evaluated amount and delegate to EntityMath -> SingleVoiceClause
            const expandedClause = String(absVal) + ' تومان ' + remainderTxt;
            const calcNote = 'محاسبه: <span dir="ltr" style="unicode-bidi:isolate;display:inline-block;">' + _formatLtrFormula(subExpr, subVal) + '</span>' + (subVal < 0 ? (' • مابه‌التفاوت: ' + fmt(absVal) + ' ت') : '');
            window.__inCalcFollowup = true;
            try {
              const delegated = parseSingleVoiceClause(expandedClause);
              if (delegated) {
                if (delegated.html && delegated.html.includes('vc-card')) {
                  const noteHtml = '<div class="vc-subnote" style="margin-bottom:4px;color:#93c5fd;">' + calcNote + '</div>';
                  delegated.html = delegated.html.replace('<div class="calc-formula-ltr', noteHtml + '<div class="calc-formula-ltr');
                }
                return delegated;
              }
            } finally {
              window.__inCalcFollowup = false;
            }
          }
        }
      }

      // Guard: if user explicitly spoke a math operator (منهای / به علاوه / ضربدر / تقسیم بر), NEVER fall through and log a bogus expense!
      if (/(?:منهای|منها|به\s*علاوه|بعلاوه|ضربدر|ضرب\s*در|تقسیم\s*بر|تقسیم\s*به|[+×÷])/.test(s0)) {
        return {
          kind: 'qa',
          answer: 'عبارت ریاضی کامل نبود؛ مثلاً بگو «۳ میلیون و ۴۵۰ منهای ۲ میلیون و ۲۰۰» یا «۳ تا ۲۵۰ تومن».'
        };
      }
      return null;
    }


    // ==================== v1.3.0: هسته هوشمند یادگیری ماشین آفلاین دستیار صوتی (Zero API) ====================
    function buildVoiceMLContext() {
      const cards = getOrderedCards((state.accounts || []).filter(a => !a.archived)).map(a => a.name);
      const clients = (state.clients || []).map(c => c.name).filter(Boolean);
      const persons = groupDebtsByPerson(getDebts()).map(g => g.name).filter(Boolean);
      const trips = (typeof getTrips === 'function' ? getTrips() : []).map(t => t.title).filter(Boolean);
      const categories = (typeof getExpenseCategories === 'function' ? getExpenseCategories() : ['خوراک','رفت‌وآمد','خرید','تفریح','قبض','سلامت','مسکن','سایر']);
      return { cards, clients, persons, trips, categories };
    }

    function pickVoiceClarifyOption(idx, optIdx) {
      const it = aiParsedItems[idx];
      if (!it || it.kind !== 'clarify' || !Array.isArray(it.options) || !it.options[optIdx]) return;
      const chosen = Object.assign({}, it.options[optIdx].item);
      if (chosen.kind === 'qa') {
        aiParsedItems.splice(idx, 1);
        const qb = document.getElementById('aiQaAnswer');
        if (qb) {
          qb.innerHTML = '<div style="white-space:pre-line;line-height:1.75;text-align:right;">' + escapeHtml(chosen.answer || '') + '</div>';
          qb.style.display = 'block';
        }
        if (!aiParsedItems.length) document.getElementById('aiPreviewWrap').style.display = 'none';
        else renderAiPreviewList();
        return;
      }
      aiParsedItems[idx] = chosen;
      renderAiPreviewList();
      document.getElementById('aiMicStatus').textContent = 'انتخاب شد — برای ثبت نهایی تأیید کن';
    }

    function voiceNavigateByText(txt) {
      if (/(?:سفرها|سفر\s*و\s*گروهی|دورهمی)/.test(txt)) { switchView('wallet'); setWalletSubTab('debts'); setDebtsSubTab('trips'); return { kind: 'qa', answer: 'بخش سفر و گروهی باز شد.' }; }
      if (/(?:قرض|دنگ|بدهی)/.test(txt)) { switchView('wallet'); setWalletSubTab('debts'); setDebtsSubTab('persons'); return { kind: 'qa', answer: 'تب قرض و دنگ باز شد.' }; }
      if (/بودجه/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'budgets'); return { kind: 'qa', answer: 'بخش بودجه ماهانه باز شد.' }; }
      if (/(?:قسط|اقساط)/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'bills'); return { kind: 'qa', answer: 'بخش اقساط باز شد.' }; }
      if (/اشتراک/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'subs'); return { kind: 'qa', answer: 'بخش اشتراک‌ها باز شد.' }; }
      if (/(?:هدف|اهداف|باکس)/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'goals'); return { kind: 'qa', answer: 'بخش اهداف پس‌انداز باز شد.' }; }
      if (/قفل/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'locked'); return { kind: 'qa', answer: 'بخش قفل‌شده‌ها باز شد.' }; }
      if (/اضافه[\s‌]*کار/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'overtime'); return { kind: 'qa', answer: 'بخش اضافه‌کاری باز شد.' }; }
      if (/برنامه[\s‌]*ریز/.test(txt)) { switchView('wallet'); setWalletSubTab('plan'); return { kind: 'qa', answer: 'بخش برنامه‌ریز مالی باز شد.' }; }
      if (/گزارش/.test(txt)) { switchView('wallet'); setWalletSubTab('report'); return { kind: 'qa', answer: 'گزارش کیف پول باز شد.' }; }
      if (/تراکنش/.test(txt)) { switchView('wallet'); setWalletSubTab('tx'); return { kind: 'qa', answer: 'لیست تراکنش‌ها باز شد.' }; }
      if (/کارفرما/.test(txt)) { switchView('clients'); return { kind: 'qa', answer: 'صفحه کارفرماها باز شد.' }; }
      if (/(?:کارها|پروژه)/.test(txt)) { switchView('work'); return { kind: 'qa', answer: 'صفحه کارها باز شد.' }; }
      if (/تنظیمات/.test(txt)) { if (typeof openSettingsModal === 'function') openSettingsModal(); return { kind: 'qa', answer: 'تنظیمات باز شد.' }; }
      return null;
    }

    function runVoiceMLDispatch(rawClause, txt, d, amt, accList, matchedAcc, matchedClient, defCard, existingDebtGroup) {
      if (typeof JibVoiceML === 'undefined' || !JibVoiceML || typeof JibVoiceML.predict !== 'function') return null;
      const ctx = buildVoiceMLContext();
      const pred = JibVoiceML.predict(rawClause, ctx);
      if (!pred || !pred.top || pred.matchedFeatures < 1) return null;

      const intent = pred.top.intent;
      const prob = pred.top.prob;
      const second = pred.second || { intent: '', prob: 0 };
      const allCats = ctx.categories;
      const hitCat = allCats.find(c => txt.includes(normFa(c))) || inferExpenseCategoryFromText(txt) || '';

      // ۱) سقف خرج ماهانه
      if (intent === 'set_spend_cap' && prob >= 0.45) {
        if (/(?:حذف|پاک|بردار|خاموش|صفر)/.test(txt) && amt <= 0) {
          return { kind: 'setSpendCap', amount: 0 };
        }
        if (amt > 0) return { kind: 'setSpendCap', amount: amt };
      }

      // ۲) ناوبری صوتی محاوره‌ای
      if (intent === 'navigate' && prob >= 0.48 && amt <= 0) {
        const navRes = voiceNavigateByText(txt);
        if (navRes) return navRes;
      }

      // ۳) بودجه محاوره‌ای (حتی بدون کلمه «بودجه»، مثل «سقف خرج خوراک ۵ میلیون»)
      if (intent === 'set_budget' && prob >= 0.48 && amt > 0 && hitCat) {
        return { kind: 'setBudget', category: hitCat, amount: amt };
      }
      if (intent === 'query_budget' && prob >= 0.48) {
        const bMap = (typeof getBudgets === 'function') ? getBudgets() : {};
        const keys = Object.keys(bMap).filter(k => Number(bMap[k]) > 0);
        if (!keys.length) return { kind: 'qa', answer: 'هنوز بودجه ماهانه‌ای تنظیم نکردی. می‌تونی بگی: «سقف خرج خوراک ۵ میلیون».' };
        const curYm = todayJalali().slice(0, 7);
        const spendByCat = {};
        (state.transactions || []).forEach(tx => {
          if (tx && tx.type === 'هزینه' && String(tx.date || '').slice(0, 7) === curYm) {
            const c = tx.category || 'سایر';
            spendByCat[c] = (spendByCat[c] || 0) + (Number(tx.amount) || 0);
          }
        });
        if (hitCat && bMap[hitCat]) {
          const lim = Number(bMap[hitCat]) || 0, sp = spendByCat[hitCat] || 0, rem = lim - sp;
          return { kind: 'qa', answer: 'بودجه «' + hitCat + '»: ' + fmt(sp) + ' از ' + fmt(lim) + ' تومان خرج شده (' + (rem >= 0 ? (fmt(rem) + ' تومان باقی‌مونده') : (fmt(-rem) + ' تومان اضافه خرج')) + ').' };
        }
        return { kind: 'qa', answer: 'وضعیت بودجه این ماه — ' + keys.slice(0, 5).map(k => k + ': ' + fmt(spendByCat[k] || 0) + ' از ' + fmt(bMap[k]) + ' ت').join(' · ') };
      }

      // ۴) تسویه یا حذف قرض محاوره‌ای (مثلاً «علی حسابشو صاف کرد» / «حساب رضا رو ببند»)
      if (intent === 'settle_debt' && prob >= 0.42 && existingDebtGroup && existingDebtGroup.openItems.length > 0 && amt <= 0) {
        return { kind: 'settlePersonDebt', personKey: existingDebtGroup.key, person: existingDebtGroup.name, amount: Math.abs(existingDebtGroup.net), date: d, card: matchedAcc || '' };
      }
      if (intent === 'delete_debt' && prob >= 0.45 && existingDebtGroup && amt <= 0) {
        return { kind: 'deletePersonDebt', personKey: existingDebtGroup.key, person: existingDebtGroup.name };
      }

      // ۵) قرض/حساب شخص با جهت نامشخص → کارت شفاف‌سازی هوشمند
      if (intent === 'add_debt_ambiguous' && amt > 0) {
        const personName = existingDebtGroup ? existingDebtGroup.name : '';
        if (personName) {
          return {
            kind: 'clarify',
            question: 'منظورت از «' + personName + '» با مبلغ ' + fmt(amt) + ' تومان چیه؟',
            options: [
              { label: 'طلب من از ' + personName, item: { kind: 'addDebt', debtType: 'owed_to_me', person: personName, amount: amt, card: matchedAcc || '', date: d, notes: '', existingAccount: true } },
              { label: 'بدهی من به ' + personName, item: { kind: 'addDebt', debtType: 'owed_by_me', person: personName, amount: amt, card: matchedAcc || '', date: d, notes: '', existingAccount: true } },
              { label: 'هزینه عادی (' + fmt(amt) + ' ت)', item: { kind: 'tx', date: d, type: 'هزینه', category: hitCat || 'سایر', amount: amt, account: defCard, notes: personName } }
            ]
          };
        }
      }

      // ۶) قرض با جهت مشخص (ترتیب آزاد کلمات)
      if ((intent === 'add_debt_lend' || intent === 'add_debt_borrow') && prob >= 0.52 && amt > 0 && existingDebtGroup) {
        return {
          kind: 'addDebt',
          debtType: intent === 'add_debt_lend' ? 'owed_to_me' : 'owed_by_me',
          person: existingDebtGroup.name,
          amount: amt,
          card: matchedAcc || '',
          date: d,
          notes: '',
          existingAccount: true
        };
      }

      // ۷) پرسش موجودی و خرج محاوره‌ای
      if (intent === 'query_balance' && prob >= 0.52 && amt <= 0) {
        if (matchedAcc) {
          const ao = state.accounts.find(a => a.name === matchedAcc);
          const bal = ao ? ao.currentBalance : 0;
          const lk = getLockedForCard(matchedAcc);
          return { kind: 'qa', answer: 'موجودی ' + matchedAcc + ': ' + fmtSigned(bal) + ' تومان' + (lk > 0 ? (' (قابل خرج: ' + fmtSigned(bal - lk) + '، قفل‌شده: ' + fmt(lk) + ')') : '') };
        }
        const tot = getActiveTotalBalance();
        return { kind: 'qa', answer: 'جمع کل موجودی: ' + fmtSigned(tot) + ' تومان، قابل خرج: ' + fmtSigned(tot - getTotalLockedThisMonth()) + ' تومان' };
      }
      if (intent === 'query_spend' && prob >= 0.52 && amt <= 0) {
        const curM = monthKeyFromDate(todayJalali());
        const mTxs = state.transactions.filter(t => monthKeyFromDate(t.date) === curM && t.category !== 'قرض و دنگ');
        if (hitCat) {
          const catSum = mTxs.filter(t => t.type === 'هزینه' && t.category === hitCat).reduce((s, t) => s + t.amount, 0);
          return { kind: 'qa', answer: 'خرج «' + hitCat + '» در این ماه: ' + maskAmt(fmt(catSum)) + ' تومان' };
        }
        return { kind: 'qa', answer: 'کل خرج خالص این ماه: ' + maskAmt(fmt(netExpenseOf(mTxs))) + ' تومان' };
      }

      // ۸) اگر مبلغ داریم اما مدل بین درآمد و هزینه مطمئن نیست → کارت شفاف‌سازی هوشمند
      if (amt > 0 && prob < 0.50 && (intent === 'add_expense' || intent === 'add_income') && (second.intent === 'add_expense' || second.intent === 'add_income')) {
        return {
          kind: 'clarify',
          question: 'این مبلغ (' + fmt(amt) + ' تومان) به چه عنوان ثبت بشه؟',
          options: [
            { label: 'هزینه (' + (hitCat || 'سایر') + ')', item: { kind: 'tx', date: d, type: 'هزینه', category: hitCat || 'سایر', amount: amt, account: defCard, notes: txt.slice(0, 60) } },
            { label: 'درآمد / واریزی', item: { kind: 'tx', date: d, type: 'درآمد', category: 'درآمد متفرقه', amount: amt, account: defCard, notes: txt.slice(0, 60) } }
          ]
        };
      }

      // ۹) fallback هوشمند درآمد / هزینه
      if ((intent === 'add_income' || intent === 'add_expense') && prob >= 0.50 && amt > 0) {
        const isInc = intent === 'add_income';
        return {
          kind: 'tx',
          date: d,
          type: isInc ? 'درآمد' : 'هزینه',
          category: isInc ? 'درآمد متفرقه' : (hitCat || 'سایر'),
          amount: amt,
          account: defCard,
          notes: isInc ? 'واریز به حساب' : (hitCat || 'هزینه')
        };
      }

      return null;
    }

    function parseSingleVoiceClause(rawClause) {
      const txt = normFa(rawClause).replace(/پس\s+انداز/g, 'پس‌انداز').trim();
      if (!txt || txt.length < 3) return null;

      const d = detectVoiceDate(txt);
      const txtForAmt = toEn(txt)
        .replace(/(?:1[34]\d{2}\s*[\/\-.]\s*\d{1,2}\s*[\/\-.]\s*\d{1,2})/g, ' ')
        .replace(/\d{1,2}\s*(?:فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)/g, ' ')
        .replace(/\d{1,3}\s*روز\s*(?:دیگر|دیگه|بعد|پیش|قبل)/g, ' ')
        .replace(/(?:^|\s)روز\s*\d{1,2}(?:\s*(?:هر\s*ماه|ماه))?/g, ' ');
      const amt = extractPersianAmount(txtForAmt);
      const accList = getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name);
      const matchedAcc = accList.find(n =>
        txt.includes(n) ||
        (n.includes('بلو') && /(?:بلو|بولو|بلور)/.test(txt)) ||
        (n.includes('مهر') && /(?:بانک\s*مهر|کارت\s*مهر|از\s*مهر|به\s*مهر|تو\s*مهر|توی\s*مهر|روی\s*مهر|\sمهر$)/.test(' ' + txt)) ||
        (n.includes('پس') && txt.includes('پس‌انداز')) ||
        (n.includes('سود') && txt.includes('سود'))
      ) || fuzzyFindName(txt, accList);
      const matchedClient = fuzzyFindName(txt, state.clients.map(c => c.name));
      const defCard = matchedAcc || accList[0] || 'بلو';


      // -۳.۹۸) v1.0.5: محاسبات هوشمند روی قسط‌ها، کارفرماها، قرض‌ها، اشتراک‌ها + ماشین حساب صوتی
      if (typeof parseVoiceCalculator === 'function') {
        const _vc = parseVoiceCalculator(rawClause);
        if (_vc) return _vc;
      }
      if (typeof parseVoiceEntityMath === 'function') {
        const _vem = parseVoiceEntityMath(rawClause, defCard, matchedAcc);
        if (_vem) return _vem;
      }

      // -۳.۹۵) v64: ویرایش عمومی صوتی (قسط، اشتراک، کار، یادآور، تراکنش)
      if (typeof parseVoiceEditCommand === 'function') {
        const _ve = parseVoiceEditCommand(txt, d, amt, accList);
        if (_ve) return _ve;
      }

      // -۳.۹) پرسش شماره کارت («شماره کارت بلو چیه؟»)
      if (/(?:شماره\s*کارت)/.test(txt) && matchedAcc) {
        const accObj = state.accounts.find(a => !a.archived && a.name === matchedAcc);
        if (accObj && accObj.cardNumber) {
          return {
            kind: 'qa',
            answer: 'شماره کارت ' + accObj.name + ': ' + toEn(accObj.cardNumber),
            actions: [{ label: 'کپی شماره کارت', code: 'copyCard:' + toEn(accObj.cardNumber) }]
          };
        }
        return { kind: 'qa', answer: 'برای کارت «' + matchedAcc + '» هنوز شماره کارتی ثبت نشده است.' };
      }

      // -۳.۹۲) یادآوری متنی/تقویمی بدون مبلغ (اولویت بالا تا هیچ قانونی آن را به قسط یا تراکنش تبدیل نکند)
      if (/(?:یادآور|یادآوری|یاداور|یاداوری|یادم\s*بنداز|یادداشت\s*تقویم)/.test(txt) && amt <= 0 && !/(?:چک|قسط|اقساط|انجام\s*شد|تیک.*بزن|تموم\s*شد|پرداخت\s*شد|حذف\s*کن|چی|چیه|لیست|نشون|بگو)/.test(txt)) {
        const cleanCalTitle = toEn(txt)
          .replace(/(?:1[34]\d{2}\s*[\/\-.]\s*\d{1,2}\s*[\/\-.]\s*\d{1,2})/g, ' ')
          .replace(/(?:\d{1,3}\s*روز\s*(?:دیگر|دیگه|بعد|پیش|قبل))/g, ' ')
          .replace(/(?:\d{1,2}|یکم|اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم|یازدهم|دوازدهم|سیزدهم|چهاردهم|پانزدهم|شانزدهم|هفدهم|هجدهم|نوزدهم|بیستم|بیست و یکم|بیست و دوم|بیست و سوم|بیست و چهارم|بیست و پنجم|بیست و ششم|بیست و هفتم|بیست و هشتم|بیست و نهم|سی‌ام|سی ام)\s*(?:فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)/g, ' ')
          .replace(/(?:یادآوری|یادآور|یاداوری|یاداور|یادم\s*بنداز|یادداشت\s*تقویم|تقویمی|متنی|توی\s*تقویم|در\s*تقویم|تو\s*تقویم|ثبت\s*کن|اضافه\s*کن|بذار|بزار|بگذار|بزن|بساز|جدید|یه|یک)/g, ' ')
          .replace(/(?:امروز|فردا|پس‌فردا|پس\s*فردا|هفته\s*بعد|هفته\s*آینده)/g, ' ')
          .replace(/(?:^|\s)(?:برای|واسه|جهت|بابت|روز|تاریخ|به|رو|را)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        return {
          kind: 'reminder',
          remKind: 'calendar',
          title: cleanCalTitle || 'یادآوری تقویمی',
          amount: 0,
          dueDate: d,
          card: ''
        };
      }

      // -۳.۹۵) تیک زدن یادآور موجود («یادآور تمدید دامنه انجام شد» / «تیک یادآور تمدید دامنه رو بزن»)
      if (/یادآور/.test(txt) && /(?:انجام\s*شد|تیک.*بزن|تموم\s*شد|پرداخت\s*شد|حذف\s*کن)/.test(txt)) {
        const openR = getReminders().filter(r => !r.done && !remMergedIntoBill(r) && r.title);
        const remRest = txt.replace(/(?:یادآوری|یادآور|تیک|رو|را|بزن|انجام\s*شد|تموم\s*شد|پرداخت\s*شد|حذف\s*کن)/g, ' ').replace(/\s+/g, ' ').trim();
        const hitR = openR.find(r => txt.includes(normFa(r.title))) ||
          (remRest.length >= 2 ? openR.find(r => normFa(r.title).includes(remRest)) : null) ||
          (fuzzyFindName(txt, openR.map(r => r.title)) ? openR.find(r => r.title === fuzzyFindName(txt, openR.map(x => x.title))) : null);
        if (hitR) return { kind: 'completeReminder', remId: hitR.id, title: hitR.title, amount: Number(hitR.amount) || 0 };
      }

      // -۳.۸۵) پرسش برنامه، قسط، یادآور یا کارهای یک تاریخ مشخص («۱۵ آذر چه برنامه‌ای داریم؟» / «فردا چه قسطی دارم؟» / «پنجشنبه چه کاری دارم؟»)
      const askSchedule = /(?:چه\s*برنامه|برنامه\s*چ|چه\s*قسط|قسطی\s*دار|چه\s*کاری|کارهایی|چه\s*خبر|چه\s*یادآور|سررسید|قرار|تراکنش|خرج.*داشت)/.test(txt) && !/(?:ثبت|اضافه|بذار|قفل کن|پرداخت شد)/.test(txt);
      if (askSchedule) {
        const targetDate = parsePersianTargetDate(txt);
        if (targetDate) {
          const ev = getMiniCalEventsForDay(targetDate.jy, targetDate.jm, targetDate.jd);
          const parts = [];
          if (ev.bills.length) parts.push('اقساط و اشتراک‌ها: ' + ev.bills.map(b => b.title + (b.amount ? (' (' + maskAmt(fmt(b.amount)) + ' ت)') : '')).join('، '));
          if (ev.tasks.length) parts.push('کارها و یادآورها: ' + ev.tasks.map(tk => tk.title + (tk.amount ? (' (' + maskAmt(fmt(tk.amount)) + ' ت)') : '')).join('، '));
          if (ev.txs.length) parts.push('تراکنش‌های ثبت‌شده: ' + toFa(ev.txs.length) + ' مورد');
          const dKey = targetDate.jy + '/' + pad2(targetDate.jm) + '/' + pad2(targetDate.jd);
          return {
            kind: 'qa',
            answer: parts.length
              ? ('برنامه ' + targetDate.label + ':\n' + parts.join('، '))
              : ('برای ' + targetDate.label + ' هیچ قسط، یادآور یا تحویل کاری ثبت نشده است '),
            actions: [{ label: 'مشاهده در تقویم', code: 'openCal:' + dKey }]
          };
        }
      }

      // -۳.۸۲) پرسش کلی اقساط، مبالغ قفل‌شده و یادآورهای این ماه («این ماه چه قسط‌هایی دارم؟» / «چقدر قفل شده؟» / «یادآورهام چیه؟»)
      if (/(?:قسط|اقساط|قفل\s*شده|قفل‌شده|یادآور)/.test(txt) && /(?:چی|چیه|چقد|چقدر|کدوم|کی|دارم|داریم|لیست|نشون|بگو)/.test(txt) && !/(?:ثبت|اضافه|قفل کن|پرداخت شد)/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        const unpaidBills = getLockedBills().filter(b => { const _bi = billDueInfo(b); return !_bi.paid && !_bi.notStarted && !_bi.finished; });
        const openRems = getReminders().filter(r => !r.done && !remMergedIntoBill(r));
        const datedDebts = getDebts().filter(d => !d.settled && d.dueDate);
        const totLk = getTotalLockedThisMonth();
        if (!unpaidBills.length && !openRems.length && !datedDebts.length) {
          return { kind: 'qa', answer: 'هیچ قسط یا یادآور باز و پرداخت‌نشده‌ای برای این ماه نداری ' };
        }
        const summaryParts = [];
        if (unpaidBills.length) summaryParts.push('اقساط ماهانه (' + toFa(unpaidBills.length) + '): ' + unpaidBills.slice(0, 3).map(b => b.title + ' روز ' + toFa(b.payDay || b.dueDay || 15) + ' (' + maskAmt(fmt(b.amount)) + ' ت)').join(' | '));
        if (datedDebts.length) summaryParts.push('قرض و دنگ (' + toFa(datedDebts.length) + '): ' + datedDebts.slice(0, 3).map(d => debtDueTitle(d) + ' (' + toFa(d.dueDate) + ')').join(' | '));
        if (openRems.length) summaryParts.push('یادآورها (' + toFa(openRems.length) + '): ' + openRems.slice(0, 3).map(r => r.title + ' (' + toFa(r.dueDate) + ')').join(' | '));
        if (totLk > 0) summaryParts.push('کل قفل‌شده: ' + maskAmt(fmt(totLk)) + ' ت');
        return {
          kind: 'qa',
          answer: summaryParts.join('، '),
          actions: [{ label: 'باز کردن برنامه‌ریز مالی', code: 'openPlan' }, { label: 'اقساط و یادآورها', code: 'openReminders' }]
        };
      }

      // -۳) پرسش فوری صوتی فوق‌هوشمند (کارهای امروز، طلب کارفرماها، خرج شخصی/کل/درآمد/سود، مقایسه، پیش‌بینی، آخرین خرج، سررسید بعدی، نرخ ارز، یادداشت کارفرما)
      // -۳.۸) مشاور خرید فوری («می‌تونم الان یه خرید ۳ میلیونی بکنم؟» / «می‌صرفه ۲ میلیون بخرم؟»)
      if (/(?:میتونم|می‌تونم|می تونم|بخرم|امکانش هست)/.test(txt) && amt > 0 && /(?:خرید|بخرم|خرج|بدم|بگیرم)/.test(txt)) {
        const da = computeDailyAllowance();
        const afterSpend = da.spendable - amt;
        if (afterSpend < 0) {
          return { kind: 'qa', answer: 'پیشنهاد نمیشه: موجودی قابل خرجت ' + maskAmt(fmt(da.spendable)) + ' ت هست و با این خرید ' + maskAmt(fmt(Math.abs(afterSpend))) + ' ت به مبالغ قفل‌شده/قسط‌ها کسری میاری.' };
        }
        const newDaily = Math.floor(afterSpend / Math.max(1, da.daysLeft));
        return {
          kind: 'qa',
          answer: 'بله، شدنیه بعد از این خرید ' + maskAmt(fmt(afterSpend)) + ' ت قابل خرج برات می‌مونه و سهمیه روزانه‌ات از ' + maskAmt(fmt(da.daily)) + ' ت به ' + maskAmt(fmt(newDaily)) + ' ت میاد (' + toFa(da.daysLeft) + ' روز ' + (da.targetLbl || 'تا پایان ماه') + ').',
          actions: [{ label: 'مشاهده گزارش', code: 'openReport' }]
        };
      }

      // -۳.۷) موتور پرس‌وجوی ترکیبی هوشمند (هر بازه زمانی × هر دسته / کارت / کلمه یادداشت / میانگین روزانه / قرض)
      if (/(?:امروز|دیروز|این هفته|هفته پیش|هفته قبل|ماه قبل|ماه پیش|امسال|(?:^|\s)کلا(?:\s|$)|کلاً|میانگین|قرض|طلب.*شخصی)/.test(txt) && /(?:چقدر|چند|جمع|میانگین|دارم|دادم|گرفتم|خرج|هزینه|درآمد)/.test(txt) && !/(?:بکن|ثبت|قرض دادم|قرض گرفتم|پس داد|بذار|سهمیه|مجاز|چقدر میتونم|چقدر می‌تونم|چقدر می تونم|چندمه|چندم|چه روزی|تاریخ)/.test(txt)) {
        // الف) پرسش درباره قرض و دنگ شخصی
        if (/(?:قرض|دنگ|طلب.*شخصی|بدهی.*شخصی)/.test(txt)) {
          const openD = getDebts().filter(d => !d.settled);
          if (!openD.length) return { kind: 'qa', answer: 'هیچ قرض یا دنگ تسویه‌نشده‌ای نداری ' };
          const toMe = openD.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + d.amount, 0);
          const byMe = openD.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + d.amount, 0);
          return {
            kind: 'qa',
            answer: 'قرض و دنگ باز: طلب تو از دیگران ' + maskAmt(fmt(toMe)) + ' ت، بدهی تو به دیگران ' + maskAmt(fmt(byMe)) + ' ت (' + openD.slice(0, 3).map(d => d.person + ': ' + fmt(d.amount)).join(' | ') + ')',
            actions: [{ label: 'باز کردن قرض و دنگ', code: 'openPlan' }]
          };
        }

        // ب) تشخیص بازه زمانی
        const todayStr = todayJalali();
        const curM = monthKeyFromDate(todayStr);
        let periodLabel = 'این ماه';
        let scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === curM);
        if (txt.includes('دیروز')) {
          const yd = shiftJalaliDate(todayStr, -1);
          periodLabel = 'دیروز';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date === yd);
        } else if (txt.includes('امروز') && !txt.includes('این ماه')) {
          periodLabel = 'امروز';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date === todayStr);
        } else if (/(?:هفته پیش|هفته قبل)/.test(txt)) {
          const dEnd = shiftJalaliDate(todayStr, -7);
          const dStart = shiftJalaliDate(todayStr, -13);
          periodLabel = 'هفته پیش';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date >= dStart && t.date <= dEnd);
        } else if (txt.includes('این هفته')) {
          const dStart = shiftJalaliDate(todayStr, -6);
          periodLabel = '۷ روز اخیر';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && t.date >= dStart && t.date <= todayStr);
        } else if (/(?:ماه قبل|ماه پیش)/.test(txt)) {
          const pm = prevMonthKey(curM);
          periodLabel = 'ماه قبل';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === pm);
        } else if (/(?:امسال|(?:^|\s)کلا(?:\s|$)|کلاً)/.test(txt)) {
          periodLabel = 'کل تاریخچه';
          scope = state.transactions.filter(t => t.category !== 'قرض و دنگ');
        }

        // پ) میانگین خرج روزانه
        if (txt.includes('میانگین')) {
          const exps = netExpenseOf(scope);
          const p = parseJalaliParts(todayStr) || [1405, 1, 1];
          let days = Math.max(1, p[2]);
          if (periodLabel === 'امروز' || periodLabel === 'دیروز') days = 1;
          else if (periodLabel === '۷ روز اخیر' || periodLabel === 'هفته پیش') days = 7;
          else if (periodLabel === 'ماه قبل') {
            const pmParts = prevMonthKey(curM).split('/').map(Number);
            days = (pmParts[0] && pmParts[1]) ? jalaliMonthDays(pmParts[0], pmParts[1]) : 30;
          } else if (periodLabel === 'کل تاریخچه') {
            const uniqDays = new Set(scope.filter(t => t.type === 'هزینه').map(t => t.date));
            days = Math.max(1, uniqDays.size);
          }
          return { kind: 'qa', answer: 'میانگین خرج روزانه در ' + periodLabel + ': ' + maskAmt(fmt(Math.round(exps / days))) + ' تومان (کل خالص: ' + maskAmt(fmt(exps)) + ' ت)' };
        }

        // ت) فیلتر کارت یا دسته یا جستجوی کلمه در یادداشت (مثلاً قهوه، اسنپ، دارو)
        const isIncQ = /(?:درآمد|گرفتم|واریز)/.test(txt) && !/(?:خرج|هزینه)/.test(txt);
        let filtered = scope.filter(t => isIncQ ? (t.type === 'درآمد' && !isReimbursementTx(t) && !isNonIncomeDeposit(t)) : t.type === 'هزینه');
        if (matchedAcc) filtered = filtered.filter(t => t.fromAccount === matchedAcc || t.toAccount === matchedAcc);

        const qCat = !isIncQ ? inferExpenseCategoryFromText(txt) : '';
        const noteKeyword = txt
          .replace(/(?:امروز|دیروز|این هفته|هفته پیش|هفته قبل|این ماه|ماه قبل|ماه پیش|امسال|کلا|کلاً|چقدر|چقدره|جمع|خرج|هزینه|کردم|داشتم|درآمد|بابت|برای|از|روی|کارت|بانک|تومان|تومن|بلو|مهر|مسکن|رفاه|؟)/g, ' ')
          .replace(/\s+/g, ' ').trim();

        let subjectLbl = isIncQ ? 'درآمد' : 'خرج';
        if (noteKeyword && noteKeyword.length >= 2) {
          const noteHits = filtered.filter(t => normFa((t.notes || '') + ' ' + (t.category || '')).includes(noteKeyword));
          if (noteHits.length > 0) {
            filtered = noteHits;
            subjectLbl = 'خرج «' + noteKeyword + '»';
          } else if (qCat) {
            filtered = filtered.filter(t => t.category === qCat);
            subjectLbl = 'خرج «' + qCat + '»';
          }
        } else if (qCat) {
          filtered = filtered.filter(t => t.category === qCat);
          subjectLbl = 'خرج «' + qCat + '»';
        }
        let total = filtered.reduce((s, t) => s + t.amount, 0);
        if (!isIncQ) {
          // سهم اشتراک شرکتی (منتظر یا بازپرداخت‌شده) خرج تو نیست
          total = filtered.reduce((s, t) => s + Math.max(0, t.amount - companyCoveredAmount(t)), 0);
          if (!qCat && !(noteKeyword && noteKeyword.length >= 2)) {
            const idx = getCompanyLinkIndex();
            const scopeReimb = scope.filter(t => isReimbursementTx(t) && !idx.reimb[t.id] && (!matchedAcc || t.toAccount === matchedAcc)).reduce((s, t) => s + t.amount, 0);
            total = Math.max(0, total - scopeReimb);
          }
        }
        return {
          kind: 'qa',
          answer: subjectLbl + (matchedAcc ? (' از ' + matchedAcc) : '') + ' در ' + periodLabel + ': ' + maskAmt(fmt(total)) + ' تومان (' + toFa(filtered.length) + ' مورد)',
          actions: qCat ? [{ label: 'مشاهده ' + qCat + '', code: 'cat:' + qCat }] : [{ label: 'مشاهده گزارش', code: 'openReport' }]
        };
      }

      // -۳.۶۵) دستورات صوتی سفر و دورهمی
      const tripsList = typeof getTrips === 'function' ? getTrips() : [];
      if (/(?:سفر|دورهمی)/.test(txt)) {
        // ساخت سفر جدید: «سفر شمال بساز با علی و رضا و سارا»
        if (/(?:بساز|ایجاد|درست کن|شروع کن|ثبت کن)/.test(txt) && /با\s+/.test(txt) && amt <= 0) {
          const tm = txt.match(/(?:سفر|دورهمی)\s+(.+?)\s+(?:بساز|ایجاد|درست کن|شروع کن|ثبت کن)/) || txt.match(/(?:بساز|ایجاد)\s+(?:سفر|دورهمی)\s+(.+?)\s+با/);
          const tTitle = tm ? tm[1].trim() : 'سفر جدید';
          const mm = txt.match(/با\s+(.+)$/);
          const mems = ['من'];
          if (mm) {
            mm[1].split(/\s+(?:و|،)\s+|\s*[،,]\s*/).map(s => s.trim()).filter(Boolean).forEach(m => {
              if (normPersonKey(m) !== normPersonKey('من') && !mems.some(x => normPersonKey(x) === normPersonKey(m))) mems.push(m);
            });
          }
          if (mems.length >= 2) return { kind: 'createTrip', title: tTitle, members: mems, date: d };
        }
        const matchedTrip = tripsList.find(t => txt.includes(normFa(t.title))) || (tripsList.length === 1 ? tripsList[0] : null);
        if (matchedTrip) {
          // سوال حساب سفر: «حساب سفر شمال چجوریه؟»
          if (/(?:چجوریه|چطوره|وضعیت|حساب|کی به کی|گزارش|چقدر)/.test(txt) && !/(?:دادم|داد|پرداخت|حذف|پاک)/.test(txt)) {
            const sum = computeTripSummary(matchedTrip);
            const lines = sum.transfers.length
              ? sum.transfers.map(tr => tr.from + ' ← ' + tr.to + ': ' + fmt(tr.amount) + ' تومان')
              : ['همه حساب‌های این سفر تسویه است.'];
            return { kind: 'qa', answer: '«' + matchedTrip.title + '» (جمع ' + fmt(sum.totalSpent) + ' ت): ' + lines.join(' | '), actions: [{ label: 'باز کردن سفر', code: 'openTrip:' + matchedTrip.id }] };
          }
          // انتقال دنگ سفر به اشخاص یا حذف سفر/خرج سفر
          if (/(?:منتقل|انتقال)/.test(txt) && /اشخاص/.test(txt)) {
            return { kind: 'transferTrip', tripId: matchedTrip.id, tripTitle: matchedTrip.title };
          }
          if (/(?:حذف\s*کن|پاک\s*کن|حذفش|پاکش)/.test(txt)) {
            const hitE = Array.isArray(matchedTrip.expenses) ? matchedTrip.expenses.find(e => e.title && txt.includes(normFa(e.title))) : null;
            if (hitE || /(?:خرج|هزینه)/.test(txt)) {
              const pickE = hitE || (matchedTrip.expenses && matchedTrip.expenses[0]);
              if (pickE) return { kind: 'deleteTripExpense', tripId: matchedTrip.id, tripTitle: matchedTrip.title, expId: pickE.id, expTitle: pickE.title, amount: pickE.amount };
            }
            return { kind: 'deleteTrip', tripId: matchedTrip.id, tripTitle: matchedTrip.title };
          }
          // تسویه در سفر: «توی سفر شمال رضا تسویه کرد»
          if (/(?:تسویه)/.test(txt)) {
            const sum = computeTripSummary(matchedTrip);
            const hitTr = sum.transfers.find(tr => txt.includes(normFa(tr.from)) || txt.includes(normFa(tr.to))) || sum.transfers[0];
            if (hitTr) return { kind: 'settleTripTransfer', tripId: matchedTrip.id, tripTitle: matchedTrip.title, from: hitTr.from, to: hitTr.to, amount: amt > 0 ? amt : hitTr.amount, date: d, card: matchedAcc || '' };
          }
          // ثبت هزینه در سفر: «توی سفر شمال ۲ میلیون بابت ویلا دادم»
          if (amt > 0) {
            let paidBy = 'من';
            (matchedTrip.members || []).forEach(m => {
              if (normPersonKey(m) !== normPersonKey('من') && new RegExp('(?:^|\\s)' + normFa(m) + '\\s+(?:داد|پرداخت|حساب)').test(txt)) paidBy = m;
            });
            const bm = txt.match(/بابت\s+(.+?)(?=\s+(?:دادم|داد|پرداخت|برای|توی|تو|$))/);
            const expTitle = bm ? bm[1].trim() : 'هزینه سفر';
            let splitBetween = (matchedTrip.members || ['من']).slice();
            const sm = txt.match(/برای\s+(.+)$/);
            if (sm) {
              const picked = [];
              (matchedTrip.members || []).forEach(m => { if (sm[1].includes(normFa(m))) picked.push(m); });
              if (picked.length) splitBetween = picked;
            }
            return { kind: 'addTripExpense', tripId: matchedTrip.id, tripTitle: matchedTrip.title, title: expTitle, amount: amt, paidBy, splitBetween, date: d, card: (paidBy === 'من' && matchedAcc) ? matchedAcc : '' };
          }
        }
      }

      // -۳.۶۴۵) v1.3.0: سقف خرج ماهانه با صدا («سقف خرج ماهانه رو بکن ۲۰ میلیون» / «سقف خرج ماهانه رو بردار»)
      if (/(?:سقف\s*خرج\s*(?:ماهانه|این\s*ماه|ماهم|کلی)|حداکثر\s*خرج\s*(?:ماهانه|ماهم)|سقف\s*ماهانه)/.test(txt)) {
        if (/(?:حذف|پاک|بردار|خاموش|صفر)/.test(txt) && amt <= 0) {
          return { kind: 'setSpendCap', amount: 0 };
        }
        if (amt > 0) return { kind: 'setSpendCap', amount: amt };
      }
      // -۳.۶۴۴) v1.3.0: بودجه محاوره‌ای با «سقف» یا «حداکثر» برای یک دسته مشخص
      if (/(?:سقف|حداکثر)/.test(txt) && amt > 0) {
        const _bCats = (typeof getExpenseCategories === 'function' ? getExpenseCategories() : ['خوراک','رفت‌وآمد','خرید','تفریح','قبض','سلامت','مسکن','سایر']);
        const _bHit = _bCats.find(c => txt.includes(normFa(c))) || '';
        if (_bHit) return { kind: 'setBudget', category: _bHit, amount: amt };
      }

      // -۳.۶۴) ناوبری صوتی مستقیم به تمام بخش‌های برنامه («قرض و دنگ رو باز کن» / «برو به اشتراک‌ها»)
      if (amt <= 0 && /(?:باز\s*کن|باز\s*کردن|نشون\s*بده|نشان\s*بده|برو\s*(?:به|صفحه|بخش|تب)|ببرم\s*به|بیار(?:\s*بالا)?)/.test(txt)) {
        if (/(?:سفرها|سفر\s*و\s*گروهی|دورهمی)/.test(txt)) { switchView('wallet'); setWalletSubTab('debts'); setDebtsSubTab('trips'); return { kind: 'qa', answer: 'بخش سفر و گروهی باز شد.' }; }
        if (/(?:قرض|دنگ|بدهی)/.test(txt)) { switchView('wallet'); setWalletSubTab('debts'); setDebtsSubTab('persons'); return { kind: 'qa', answer: 'تب قرض و دنگ باز شد.' }; }
        if (/بودجه/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'budgets'); return { kind: 'qa', answer: 'بخش بودجه ماهانه باز شد.' }; }
        if (/(?:قسط|اقساط)/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'bills'); return { kind: 'qa', answer: 'بخش اقساط باز شد.' }; }
        if (/اشتراک/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'subs'); return { kind: 'qa', answer: 'بخش اشتراک‌ها باز شد.' }; }
        if (/(?:هدف|اهداف|باکس)/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'goals'); return { kind: 'qa', answer: 'بخش اهداف پس‌انداز باز شد.' }; }
        if (/قفل/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'locked'); return { kind: 'qa', answer: 'بخش قفل‌شده‌ها باز شد.' }; }
        if (/اضافه[\s\u200c]*کار/.test(txt)) { switchView('wallet'); setWalletSubTab('plan', 'overtime'); return { kind: 'qa', answer: 'بخش اضافه‌کاری باز شد.' }; }
        if (/برنامه[\s\u200c]*ریز/.test(txt)) { switchView('wallet'); setWalletSubTab('plan'); return { kind: 'qa', answer: 'بخش برنامه‌ریز مالی باز شد.' }; }
        if (/گزارش/.test(txt)) { switchView('wallet'); setWalletSubTab('report'); return { kind: 'qa', answer: 'گزارش کیف پول باز شد.' }; }
        if (/تراکنش/.test(txt)) { switchView('wallet'); setWalletSubTab('tx'); return { kind: 'qa', answer: 'لیست تراکنش‌ها باز شد.' }; }
        if (/کارفرما/.test(txt)) { switchView('clients'); return { kind: 'qa', answer: 'صفحه کارفرماها باز شد.' }; }
        if (/(?:کارها|پروژه)/.test(txt)) { switchView('work'); return { kind: 'qa', answer: 'صفحه کارها باز شد.' }; }
        if (/تنظیمات/.test(txt)) { if (typeof openSettingsModal === 'function') openSettingsModal(); return { kind: 'qa', answer: 'تنظیمات باز شد.' }; }
      }

      // -۳.۶۳) دستورات صوتی بودجه ماهانه (ثبت سقف یا پرسش وضعیت)
      if (/بودجه/.test(txt)) {
        const allCats = (typeof getExpenseCategories === 'function' ? getExpenseCategories() : ['خوراک','رفت‌وآمد','خرید','تفریح','قبض','سلامت','مسکن','سایر']);
        const hitCat = allCats.find(c => txt.includes(normFa(c))) || '';
        if (amt > 0 && hitCat && !/(?:چقدر|چند|مونده|وضعیت)/.test(txt)) {
          return { kind: 'setBudget', category: hitCat, amount: amt };
        }
        if (/(?:چقدر|چند|مونده|وضعیت|گزارش|چطوره)/.test(txt)) {
          const bMap = (typeof getBudgets === 'function') ? getBudgets() : {};
          const keys = Object.keys(bMap).filter(k => Number(bMap[k]) > 0);
          if (!keys.length) return { kind: 'qa', answer: 'هنوز هیچ بودجه ماهانه‌ای تنظیم نکردی. می‌تونی بگی: «بودجه خوراک رو بکن ۶ میلیون».' };
          const curYm = todayJalali().slice(0, 7);
          const spendByCat = {};
          (state.transactions || []).forEach(tx => {
            if (tx && tx.type === 'هزینه' && String(tx.date || '').slice(0, 7) === curYm) {
              const c = tx.category || 'سایر';
              spendByCat[c] = (spendByCat[c] || 0) + (Number(tx.amount) || 0);
            }
          });
          if (hitCat && bMap[hitCat]) {
            const lim = Number(bMap[hitCat]) || 0;
            const sp = spendByCat[hitCat] || 0;
            const rem = lim - sp;
            return { kind: 'qa', answer: 'بودجه «' + hitCat + '»: ' + fmt(sp) + ' از ' + fmt(lim) + ' تومان خرج شده (' + (rem >= 0 ? (fmt(rem) + ' تومان باقی‌مونده') : (fmt(-rem) + ' تومان اضافه خرج')) + ').' };
          }
          const lines = keys.slice(0, 5).map(k => k + ': ' + fmt(spendByCat[k] || 0) + ' از ' + fmt(bMap[k]) + ' ت');
          return { kind: 'qa', answer: 'وضعیت بودجه این ماه — ' + lines.join(' · ') };
        }
      }

      // -۳.۶۲) دستورات صوتی اضافه‌کاری (ثبت ساعت یا پرسش جمع ماه)
      if (/اضافه[\s\u200c]*کار/.test(txt)) {
        const hrsM = toEnDigits(txt).match(/(\d+(?:[.,/]\d+)?)\s*ساعت/);
        if (hrsM && !/(?:چقدر|چند|جمع|وضعیت)/.test(txt)) {
          const hrs = parseFloat(hrsM[1].replace(',', '.')) || 0;
          if (hrs > 0) {
            const noteM = txt.match(/(?:بابت|برای)\s+(.+?)(?=\s*(?:$|ثبت|اضافه))/);
            return { kind: 'addOvertime', hours: hrs, amount: amt > 0 ? amt : 0, title: noteM ? noteM[1].trim() : 'اضافه‌کاری', date: d };
          }
        }
        if (/(?:چقدر|چند|جمع|وضعیت)/.test(txt)) {
          const curYm = todayJalali().slice(0, 7);
          const ovList = (typeof getOvertimeLogs === 'function' ? getOvertimeLogs() : []).filter(x => String(x.date || '').slice(0, 7) === curYm);
          const totH = ovList.reduce((s, x) => s + (Number(x.hours) || 0), 0);
          const totA = ovList.reduce((s, x) => s + (Number(x.amount) || 0), 0);
          if (!ovList.length) return { kind: 'qa', answer: 'این ماه هنوز اضافه‌کاری ثبت نشده.' };
          return { kind: 'qa', answer: 'اضافه‌کاری این ماه: ' + toFa(totH) + ' ساعت' + (totA > 0 ? (' (مجموع ' + fmt(totA) + ' تومان)') : '') + '.' };
        }
      }

      // -۳.۶۱) حذف سفر یا انتقال دنگ سفر به اشخاص با صدا
      if (/سفر/.test(txt) && /(?:حذف\s*کن|پاک\s*کن|منتقل\s*کن|انتقال\s*بده)/.test(txt)) {
        const tripsAll = getTrips();
        const hitT = tripsAll.find(t => txt.includes(normFa(t.title))) || (tripsAll.length === 1 ? tripsAll[0] : null);
        if (hitT) {
          if (/(?:منتقل|انتقال)/.test(txt) && /اشخاص/.test(txt)) {
            return { kind: 'transferTrip', tripId: hitT.id, tripTitle: hitT.title };
          }
          if (/(?:حذف\s*کن|پاک\s*کن)/.test(txt) && !/(?:خرج|هزینه)/.test(txt)) {
            return { kind: 'deleteTrip', tripId: hitT.id, tripTitle: hitT.title };
          }
        }
      }

      // -۳.۶) دستورات صوتی قرض و دنگ (تطبیق هوشمند با حساب‌های موجود چندکلمه‌ای، جهت طلب/بدهی، چندموردی، دنگ گروهی و حذف)
      const _allDebtGroups = groupDebtsByPerson(getDebts()).sort((a, b) => b.key.length - a.key.length);
      const _txtNoSp = txt.replace(/\s+/g, '');
      const _existingDebtGroup = _allDebtGroups.find(g => {
        if (!g.key || g.key.length < 2) return false;
        return txt.includes(g.key) || _txtNoSp.includes(g.key.replace(/\s+/g, ''));
      }) || null;
      const _isDebtAddToExisting = !!_existingDebtGroup && amt > 0 && /(?:اضافه|بذار|بگذار|ثبت|بنداز|بنویس|حساب|قرض|دنگ|بدهی|طلب|دادم|گرفتم|بدهکار|طلبکار)/.test(txt);

      const _isDebtDelPerson = !!_existingDebtGroup && amt <= 0 && /(?:کل\s+حساب|حذف\s+حساب|حساب\s+.*(?:حذف|پاک))/.test(txt);
      if (/(?:قرض|دنگ|بدهی|طلب|بدهکارم|طلبکارم|بدهکاره)/.test(txt) || _isDebtAddToExisting || _isDebtDelPerson) {
        // حذف کل حساب یک شخص: «کل حساب علی رو حذف کن» / «حساب امیر حسین رو پاک کن»
        if (_existingDebtGroup && /(?:کل\s+حساب|حذف\s+حساب|حساب\s+.*(?:حذف|پاک))/.test(txt) && amt <= 0) {
          return { kind: 'deletePersonDebt', personKey: _existingDebtGroup.key, person: _existingDebtGroup.name };
        }
        // حذف یک مورد قرض/بدهی: «بدهی قهوه علی رو حذف کن»
        if (/(?:حذف\s*کن|پاک\s*کن|حذفش|پاکش)/.test(txt)) {
          const openD = getDebts().filter(d => !d.settled);
          const hitD = openD.map(d => {
            let sc = 0;
            const pn = normFa(d.person || '');
            const nn = normFa(d.notes || '');
            if (pn && (txt.includes(pn) || _txtNoSp.includes(pn.replace(/\s+/g, '')))) sc += 3;
            else if (pn && pn.split(/\s+/).some(w => w.length >= 2 && txt.includes(w))) sc += 1;
            if (nn && nn.split(/\s+/).some(w => w.length >= 2 && txt.includes(w))) sc += 4;
            if (txt.includes('بدهی') && d.type === 'owed_by_me') sc += 2;
            if (txt.includes('طلب') && d.type === 'owed_to_me') sc += 2;
            return { d, sc };
          }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).map(x => x.d)[0] || _findPhoneticEntity(orig, openD, d => (d.person || '') + ' ' + (d.notes || ''));
          if (hitD) return { kind: 'deleteDebt', debtId: hitD.id, person: hitD.person, amount: hitD.amount, notes: hitD.notes || '' };
        }
        // تسویه کامل: «حساب رضا تسویه شد» یا «امیر حسین قرضشو پس داد»
        if (/(?:پس\s*داد|پس\s*دادم|تسویه\s*کرد|تسویه\s*کردم|تسویه\s*شد|تسویه\s*کن|برگردوند|صاف\s*کرد|صاف\s*شد|ببند|صفر\s*کن|بدهیشو\s*داد|دنگشو\s*داد|پرداخت\s*شد)/.test(txt) && amt <= 0) {
          const openGroups = _allDebtGroups.filter(g => g.openItems.length > 0);
          const hitG = (_existingDebtGroup && _existingDebtGroup.openItems.length > 0) ? _existingDebtGroup : openGroups.find(g => txt.includes(g.key));
          if (hitG) return { kind: 'settlePersonDebt', personKey: hitG.key, person: hitG.name, amount: Math.abs(hitG.net), date: d, card: matchedAcc || '' };
        }
        // دنگ گروهی: «دنگ شام ۱ میلیون با علی و رضا و سارا، من حساب کردم»
        if (/دنگ/.test(txt) && /با\s+/.test(txt) && amt > 0) {
          const dm = txt.match(/دنگ\s+(.+?)\s+(?:\d|[۰-۹]|یک|دو|سه|چهار|پنج|شش|هفت|هشت|نه|ده)/);
          const noteTxt = dm ? ('دنگ ' + dm[1].trim()) : 'دنگ گروهی';
          const mm = txt.match(/با\s+([^،,]+?)(?=\s*(?:،|,|من\s+حساب|خودم\s+حساب|$))/);
          if (mm) {
            const others = mm[1].split(/\s+و\s+|\s*،\s*/).map(s => s.trim()).filter(s => s && normPersonKey(s) !== normPersonKey('من'));
            if (others.length >= 1) {
              const share = Math.round(amt / (others.length + 1));
              return others.map(p => ({ kind: 'addDebt', debtType: 'owed_to_me', person: p, amount: share, card: '', date: d, notes: noteTxt }));
            }
          }
        }
        // ثبت قرض/بدهی (جدید یا اضافه کردن دقیق به حساب موجود با تشخیص جهت طلب/بدهی)
        if (amt > 0 && (/(?:دادم|گرفتم|بدهکارم|طلبکارم|بدهکاره|اضافه|بذار|بگذار|بنداز|بنویس|ثبت)/.test(txt) || _isDebtAddToExisting)) {
          const explicitLend = /(?:قرض\s*دادم|طلبکارم|طلب\s*دارم|طلب(?:ش|م)?(?:\s|$)|بهم\s*بدهکار|بدهکاره|بهش\s*دادم|دادم\s*بهش)/.test(txt) || (txt.includes('دادم') && !/(?:بدهکارم|بدهی|قرض\s*گرفتم)/.test(txt));
          const explicitBorrow = /(?:قرض\s*گرفتم|بدهکارم|بدهی(?:م)?(?:\s|$)|باید\s*بدم|ازش\s*گرفتم|بهم\s*داد)/.test(txt) || (txt.includes('گرفتم') && !/(?:طلبکارم|طلب)/.test(txt));
          let debtType = 'owed_to_me';
          if (explicitBorrow && !explicitLend) debtType = 'owed_by_me';
          else if (explicitLend && !explicitBorrow) debtType = 'owed_to_me';
          else if (_existingDebtGroup && !/(?:اضافه|بذار|بگذار|بنداز|حساب)/.test(txt)) {
            return {
              kind: 'clarify',
              question: 'منظورت از «' + _existingDebtGroup.name + '» با مبلغ ' + fmt(amt) + ' تومان چیه؟',
              options: [
                { label: 'طلب من از ' + _existingDebtGroup.name, item: { kind: 'addDebt', debtType: 'owed_to_me', person: _existingDebtGroup.name, amount: amt, card: matchedAcc || '', date: d, notes: '', existingAccount: true } },
                { label: 'بدهی من به ' + _existingDebtGroup.name, item: { kind: 'addDebt', debtType: 'owed_by_me', person: _existingDebtGroup.name, amount: amt, card: matchedAcc || '', date: d, notes: '', existingAccount: true } },
                { label: 'هزینه عادی (' + fmt(amt) + ' ت)', item: { kind: 'tx', date: d, type: 'هزینه', category: inferExpenseCategoryFromText(txt) || 'سایر', amount: amt, account: defCard, notes: _existingDebtGroup.name } }
              ]
            };
          } else if (_existingDebtGroup) {
            debtType = (_existingDebtGroup.net < 0 || _existingDebtGroup.owedByMe > _existingDebtGroup.owedToMe) ? 'owed_by_me' : 'owed_to_me';
          }

          let person = _existingDebtGroup ? _existingDebtGroup.name : '';
          if (!person) {
            const pm = txt.match(/(?:به|از)\s+(?:حساب\s+)?([^\s]+(?:\s+[^\s]+){0,2}?)(?=\s+(?:قرض|دنگ|بابت|برای|بدهکارم|طلبکارم|بدهکاره|اضافه|بذار|ثبت))/) ||
                       txt.match(/(?:قرض|دنگ)\s+(?:دادم|گرفتم)\s+(?:به|از)\s+([^\s]+(?:\s+[^\s]+){0,1})/) ||
                       txt.match(/حساب\s+([^\s]+(?:\s+[^\s]+){0,1}?)(?=\s+(?:اضافه|بذار|بگذار|ثبت|قرض|بدهی|طلب|$))/);
            const cand = pm ? pm[1].replace(/\s+(?:رو|را|هم|دیگه)$/, '').trim() : '';
            person = (cand && !accList.some(a => normFa(a) === normFa(cand))) ? cand : 'شخص';
          }
          const nm = txt.match(/(?:بابت|برای)\s+(.+?)(?=\s*(?:$|[،,]|بدهکارم|طلبکارم|بدهکاره|قرض\s*دادم|قرض\s*گرفتم|اضافه\s*کن|بذار|بگذار|ثبت\s*کن|از\s+کارت|به\s+کارت|تو\s+حساب|توی\s+حساب|به\s+حساب))/);
          const notes = nm ? nm[1].trim() : '';
          return { kind: 'addDebt', debtType, person, amount: amt, card: matchedAcc || '', date: d, notes, existingAccount: !!_existingDebtGroup };
        }
      }

      // -۳.۵۵) دستور صوتی واریز به باکس هدف («۲ میلیون بذار تو باکس رم»)
      if (/باکس/.test(txt) && amt > 0 && /(?:بذار|بگذار|گذاشتم|ریختم|بریز|زدم|واریز|اضافه|بردار|برداشتم|کم\s*کن|کم\s*کردم)/.test(txt)) {
        const boxGoals = getGoals().filter(g => g.mode === 'box');
        const hitG = boxGoals.find(g => txt.includes(normFa(g.title))) || boxGoals[0];
        if (hitG) {
          const isWithdraw = /(?:بردار|برداشتم|کم\s*کن|کم\s*کردم)/.test(txt);
          return { kind: 'boxAdjust', goalId: hitG.id, title: hitG.title, amount: amt, sign: isWithdraw ? -1 : 1 };
        }
      }

      // -۳.۵) حافظه آخرین ثبت: حذف یا اصلاح صوتی آخری («آخری رو پاک کن»، «آخری رو عوض کن به مهر»، «مبلغ آخری رو بکن ۳۵۰»)
      if (/(?:آخری|آخرین|آخرم|آخر\s|آخر$)/.test(txt) && /(?:پاک|حذف|لغو|عوض|تغییر|بکن|بذار|بگذار)/.test(txt)) {
        const lt = getLastTrackedTx();
        if (!lt) return { kind: 'qa', answer: 'هیچ تراکنش اخیری برای اصلاح یا حذف پیدا نشد.' };
        if (/(?:پاک|حذف|لغو)/.test(txt)) {
          return { kind: 'undoLastTx', txId: lt.id, title: (lt.notes || lt.category) + ' (' + fmt(lt.amount) + ' ت)' };
        }
        const upd = { kind: 'editLastTx', txId: lt.id, orig: lt, newAmount: amt > 0 ? amt : 0, newAccount: matchedAcc || '' };
        if (upd.newAmount > 0 || upd.newAccount) return upd;
      }

      // -۳.۲) گزارش کلی و جمع‌بندی هوشمند («وضعیتم چطوره؟» / «یه جمع‌بندی بده» / «اوضاع مالی چطوره؟»)
      if (/(?:وضعیتم چطور|اوضاع مالی|جمع‌بندی|جمع بندی|گزارش کلی|حالم چطور|خلاصه وضعیت)/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        const da = computeDailyAllowance();
        const curMTxs = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
        const mInc = realIncomeOf(curMTxs);
        const mExp = netExpenseOf(curMTxs);
        const owed = state.clients.filter(c => c.balance > 0).reduce((s, c) => s + c.balance, 0);
        const dueToday = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده' && w.dueDate && daysUntilJalali(w.dueDate) <= 0).length;
        const lines = [
          'قابل خرج: ' + maskAmt(fmt(da.spendable)) + ' ت، سهمیه امروز: ' + maskAmt(fmt(da.daily)) + ' ت',
          'این ماه: درآمد ' + maskAmt(fmt(mInc)) + ' ت | خرج خالص ' + maskAmt(fmt(mExp)) + ' ت',
          owed > 0 ? ('طلب از کارفرماها: ' + maskAmt(fmt(owed)) + ' ت') : 'همه کارفرماها تسویه هستند ',
          dueToday > 0 ? (toFa(dueToday) + ' کار فوری برای امروز داری') : 'امروز کار فوری عقب‌افتاده‌ای نداری '
        ];
        return {
          kind: 'qa',
          answer: lines.join('\n'),
          actions: [
            { label: 'گزارش کامل', code: 'openReport' },
            { label: 'تب کارها', code: 'openTasks' }
          ]
        };
      }

      // -۳.۱) پرسش محاوره‌ای موجودی («چقدر ته جیبم مونده؟» / «چقدر پول دستم مونده؟»)
      if (/(?:ته جیب|دستم مونده|برام مونده|پول دارم)/.test(txt) && !/(?:بکن|ثبت|خرج|باکس)/.test(txt)) {
        const da = computeDailyAllowance();
        return {
          kind: 'qa',
          answer: 'موجودی قابل خرجت: ' + maskAmt(fmt(da.spendable)) + ' تومان، سهم امروز: ' + maskAmt(fmt(da.daily)) + ' تومان',
          actions: [{ label: 'مشاهده گزارش', code: 'openReport' }]
        };
      }

      // «یادآور فردا تمدید دامنه ۵۰۰» = ساختن یادآور، نه پرسش
      const isReminderCreateIntent = /^(?:یه\s*|یک\s*)?(?:یادآور|یادآوری|یادم\s*بنداز)(?:\s|$)/.test(txt) && !/(?:چی|چیه|چیا|دارم|داریم|کدوم|لیست|نشون|چند)/.test(txt);
            const isQuestionIntent = /(?:چقدره|چقدر|چنده|چندمه|چندم|چند تا|چندتا|موجودی|طلبکارم|طلب دارم|بدهکار|باید.*بده|می‌خوام|میخوام|چیا دارم|چیاست|چیا هستن|چیا هست|چه کار|چه ویدیو|چه قسط|چه اشتراک|چه روزی|اولویت|در چه حال|گزارش|بیشترین|کمتر|بیشتر از ماه قبل|پیش‌بینی|پیش بینی|آخرین|آخرم|آخر\s|آخر$|چی بود|کی بود|کیه|کی هست|کی تمدید|نرخ دلار|نرخ یورو|نرخ ارز|بدهکاره|بدهکارن|یادداشت.*چیه|یادداشت.*چی|یادآوری|یادآور|تاریخ امروز|کیا|کدوم|کدام|مونده|پرداخت نشده|حسابام|کارت‌هام|کارتام|وضعیت|چیه)/.test(txt)
        && !/(?:بکن|بذار|بگذار|تنظیم|قفل کن|واریز کن|واریز شد|انتقال بده|ثبت کن|پرداخت شد|اضافه کن)/.test(txt)
        && !isReminderCreateIntent && !/هر\s*کدوم/.test(txt)
        && !(matchedClient && amt > 0 && /(?:ریلز|ویدیو|کلیپ|ضبط|ریخت|واریز|داد)/.test(txt));

      if (isQuestionIntent) {
        const curM = monthKeyFromDate(todayJalali());
        const prevM = prevMonthKey(curM);
        const monthNetExp = (ym) => {
          return netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === ym));
        };

        // ۰) تاریخ امروز («امروز چندمه؟» / «تاریخ امروز چنده؟» / «امروز چه روزیه؟»)
        if (/(?:امروز چندمه|امروز چندم|تاریخ امروز|امروز چه روزی|چندم ماه)/.test(txt)) {
          return {
            kind: 'qa',
            answer: 'امروز ' + getTodayPersianDisplay().full + ' است.',
            actions: [{ label: 'باز کردن تقویم', code: 'openCal' }]
          };
        }

        // الف) سهمیه مجاز روزانه
        if (/(?:سهمیه|مجاز|چقدر میتونم|چقدر می‌تونم|چقدر می تونم|خرج روزانه)/.test(txt)) {
          const da = computeDailyAllowance();
          return { kind: 'qa', answer: 'سهم امروزت: ' + maskAmt(fmt(da.daily)) + ' تومان (' + toFa(da.daysLeft) + ' روز تا پایان ماه از ' + maskAmt(fmt(da.spendable)) + ' ت قابل خرج)' };
        }

        // ب) نرخ دلار و یورو
        if (/(?:نرخ دلار|نرخ یورو|نرخ ارز|دلار چنده|یورو چنده)/.test(txt)) {
          const fx = getFxRates();
          if (!fx.usd && !fx.eur) return { kind: 'qa', answer: 'هنوز نرخ روز دلار و یورو دریافت نشده؛ از تب کیف پول به اشتراک‌ها دکمه «نرخ روز» را بزن.' };
          return { kind: 'qa', answer: 'نرخ ثبت‌شده: دلار ' + fmt(fx.usd) + ' ت، یورو ' + fmt(fx.eur) + ' ت' + (fx.source ? (' (' + fx.source + ')') : '') };
        }

        // پ) خواندن یادداشت کارفرما
        if (txt.includes('یادداشت') && matchedClient) {
          const note = getClientNote(matchedClient);
          return { kind: 'qa', answer: note ? ('یادداشت ' + matchedClient + ': ' + note) : ('برای ' + matchedClient + ' یادداشتی ثبت نشده است.') };
        }

        // ت) کارهای امروز، در حال ادیت، یا اولویت‌ها
        if (/(?:چند تا کار|چندتا کار|چند تا ویدیو|چندتا ویدیو|در حال ادیت|امروز|اولویت|چه کار|چیا دارم)/.test(txt) && !/(?:خرج|هزینه|درآمد|سود|کارفرما)/.test(txt)) {
          if (/(?:در حال ادیت|مانده|باقیمانده)/.test(txt)) {
            const ed = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
            if (!ed.length) return { kind: 'qa', answer: 'هیچ کارِ در جریانی نداری ' };
            return { kind: 'qa', answer: toFa(ed.length) + ' کار در جریان داری: ' + ed.slice(0, 4).map(w => w.title + ' (' + w.client + ')').join(' | ') };
          }
          const dueW = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده' && w.dueDate && daysUntilJalali(w.dueDate) <= 0);
          const dueR = getReminders().filter(r => !r.done && !remMergedIntoBill(r) && r.dueDate && daysUntilJalali(r.dueDate) <= 0);
          const totToday = dueW.length + dueR.length;
          if (!totToday) {
            const activeW = state.workItems.filter(w => w.status !== 'تحویل شده' && w.status !== 'انجام شده' && w.status !== 'لغو شده');
            return { kind: 'qa', answer: 'برای امروز کار با سررسید فوری نداری ' + (activeW.length ? (' (در کل ' + toFa(activeW.length) + ' کار در حال انجام داری)') : '') };
          }
          const parts = [];
          dueW.slice(0, 4).forEach(w => parts.push('کار: ' + w.title + ' (' + w.client + ')'));
          dueR.slice(0, 3).forEach(r => parts.push('یادآور: ' + r.title));
          return { kind: 'qa', answer: 'امروز ' + toFa(totToday) + ' مورد فوری داری: ' + parts.join(' | '), actions: [{ label: 'باز کردن تب کارها', code: 'openTasks' }] };
        }

        // ث) سررسید قسط یا اشتراک بعدی
        if (/(?:قسط بعدی|اشتراک بعدی|تمدید بعدی|کی تمدید|سررسید بعدی)/.test(txt) || (/(?:کی هست|کیه)/.test(txt) && /(?:قسط|اشتراک|تمدید|سررسید|قبض)/.test(txt))) {
          const ups = [];
          getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM)).forEach(s => ups.push({ d: daysUntilRenewDay(s.renewDay), lbl: 'اشتراک ' + s.title + ' (' + formatSubOrigPrice(s) + ')' }));
          getActiveLockedBills().forEach(b => ups.push({ d: daysUntilRenewDay(b.payDay || b.dueDay || 15), lbl: 'قفل‌شده ' + b.title + ' (' + fmt(b.amount) + ' ت)' }));
          if (!ups.length) return { kind: 'qa', answer: 'هیچ قسط یا اشتراک پرداخت‌نشده‌ای در صف نداری ' };
          ups.sort((a, b) => a.d - b.d);
          const nx = ups[0];
          return { kind: 'qa', answer: 'نزدیک‌ترین سررسید: ' + nx.lbl + ' — ' + (nx.d === 0 ? 'امروز' : (toFa(nx.d) + ' روز مانده')) };
        }

        // ج) آخرین تراکنش، آخرین خرج، آخرین درآمد یا آخرین واریزی (در هر ترتیب کلمات مثل «تراکنش آخر من چی بود» یا «آخرین تراکنشم»)
        if (/(?:آخرین|آخرم|آخر\s|آخر$|آخری)/.test(txt)) {
          if (matchedClient && /(?:واریز|پرداخت|دریافت)/.test(txt)) {
            const lp = state.payments.find(p => p.client === matchedClient);
            return { kind: 'qa', answer: lp ? ('آخرین واریزی ' + matchedClient + ': ' + fmt(lp.amount) + ' ت در تاریخ ' + toFa(lp.date)) : ('هنوز واریزی‌ای از ' + matchedClient + ' ثبت نشده.') };
          }
          let ltx = null;
          if (/(?:بازپرداخت)/.test(txt)) ltx = state.transactions.find(t => isReimbursementTx(t));
          else if (/(?:درآمد|واریز)/.test(txt)) ltx = state.transactions.find(t => t.type === 'درآمد' && !isReimbursementTx(t));
          else if (/(?:خرج|هزینه)/.test(txt)) ltx = state.transactions.find(t => t.type === 'هزینه' && !isCompanyReimbursedExpenseTx(t));
          else ltx = state.transactions[0] || null;
          if (!ltx) return { kind: 'qa', answer: 'هنوز تراکنشی ثبت نشده است.' };
          const isReimbLtx = isReimbursementTx(ltx);
          const ltxLbl = isReimbLtx ? 'بازپرداخت' : ltx.type;
          const cardUsed = ltx.type === 'انتقال' ? (ltx.fromAccount + ' به ' + ltx.toAccount) : (ltx.fromAccount || ltx.toAccount || '');
          return {
            kind: 'qa',
            answer: 'آخرین ' + ltxLbl + ': ' + maskAmt(fmt(ltx.amount)) + ' ت (' + (ltx.notes || ltx.category) + (cardUsed ? ('، کارت ' + cardUsed) : '') + '، ' + toFa(ltx.date) + ')'
          };
        }

        // چ) پیش‌بینی مانده آخر ماه
        if (/(?:پیش‌بینی|پیش بینی)/.test(txt)) {
          const p = parseJalaliParts(todayJalali()) || [1405, 1, 1];
          const passed = Math.max(1, p[2]);
          const left = Math.max(0, jalaliMonthDays(p[0], p[1]) - p[2]);
          const curE = monthNetExp(curM);
          const estMore = Math.round((curE / passed) * left);
          const totBal = getActiveTotalBalance();
          const proj = totBal - getTotalLockedThisMonth() - estMore;
          return { kind: 'qa', answer: 'پیش‌بینی مانده پایان ماه (با سرعت خرج فعلی): ' + maskAmt(fmtSigned(proj)) + ' تومان' };
        }

        // ح) بیشترین خرج یا مقایسه با ماه قبل
        if (/(?:بیشترین خرج|بیشترین هزینه|بیشتر از ماه قبل|کمتر از ماه قبل|مقایسه)/.test(txt)) {
          const curE = monthNetExp(curM), prevE = monthNetExp(prevM);
          const curScope = state.transactions.filter(t => monthKeyFromDate(t.date) === curM);
          const netCat = computeNetExpensesByCat(curScope);
          const top = Object.entries(netCat.byCat).sort((a, b) => b[1] - a[1])[0];
          const parts = [];
          if (prevE > 0) {
            const pct = Math.round(((curE - prevE) / prevE) * 100);
            parts.push(pct < 0 ? (toFa(Math.abs(pct)) + '٪ کمتر از ماه قبل خرج کردی') : (pct > 0 ? (toFa(pct) + '٪ بیشتر از ماه قبل خرج کردی') : 'دقیقاً هم‌اندازه ماه قبل خرج کردی'));
          }
          if (top) parts.push('بیشترین خرج این ماه: ' + top[0] + ' (' + maskAmt(fmt(top[1])) + ' ت)');
          return { kind: 'qa', answer: parts.length ? parts.join('، ') : 'هنوز هزینه‌ای در این ماه ثبت نشده.', actions: top ? [{ label: 'مشاهده خرج‌های ' + top[0] + '', code: 'cat:' + top[0] }, { label: 'گزارش کامل', code: 'openReport' }] : [] };
        }

        // ژ.۶) به کیا بدهکارم؟
        if (/(?:به کیا بدهکار|بدهی.*من|من.*بدهکارم)/.test(txt)) {
          const myDebts = getDebts().filter(d => !d.settled && d.type === 'owed_by_me');
          if (!myDebts.length) return { kind: 'qa', answer: 'هیچ بدهی شخصی ثبت‌شده‌ای به کسی نداری ' };
          const s = myDebts.reduce((a, b) => a + b.amount, 0);
          return { kind: 'qa', answer: 'جمع بدهی تو به دیگران: ' + maskAmt(fmt(s)) + ' تومان (' + myDebts.slice(0, 3).map(d => d.person + ': ' + fmt(d.amount)).join(' | ') + ')', actions: [{ label: 'برنامه‌ریز مالی', code: 'openPlan' }] };
        }

        // خ) جمع طلب از همه کارفرماها
        // خ.۰) طلب از شرکت بابت اشتراک‌های شرکتی که خودم پرداخت کردم
        if (/شرکت/.test(txt) && /(?:طلب|بدهکار|برگردون|بازپرداخت|بده)/.test(txt)) {
          const rc = getCompanyReceivable();
          return { kind: 'qa', answer: rc > 0 ? ('طلب تو از شرکت (اشتراک‌هایی که خودت پرداختی و هنوز برنگشته): ' + maskAmt(fmt(rc)) + ' تومان') : 'از شرکت طلبی نداری؛ همه اشتراک‌های شرکتی تسویه شده‌اند ', actions: [{ label: 'اشتراک‌ها', code: 'openSubs' }] };
        }
        if (/(?:همه کارفرما|کل طلب|از کارفرماها|جمع طلب|طلب کل|بدهکارا|کیا.*بدهکار|کی.*بدهکار|کدوم.*بدهکار|کارفرما.*بدهکار|بهم بدهکار|طلب\s*دارم\s*از\s*کی|از\s*کی.*طلب)/.test(txt) && !matchedClient) {
          const debtors = state.clients.filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
          if (!debtors.length) return { kind: 'qa', answer: 'از هیچ کارفرمایی طلب نداری؛ همه تسویه هستند ' };
          const sum = debtors.reduce((s, c) => s + c.balance, 0);
          return { kind: 'qa', answer: 'جمع کل طلب از کارفرماها: ' + maskAmt(fmt(sum)) + ' تومان (' + debtors.slice(0, 3).map(c => c.name + ': ' + fmt(c.balance)).join(' | ') + ')', actions: [{ label: 'باز کردن کارفرماها', code: 'openClients' }] };
        }

        // خ.۵) پرسش درباره بدهی یا طلب یک شخص مشخص در قرض و دنگ («امیر چقدر بهم بدهکاره؟»)
        if (/(?:بدهکار|طلب|قرض|دنگ|باید.*بده)/.test(txt) && !matchedClient) {
          const openDebts = getDebts().filter(d => !d.settled);
          const matchedDebts = openDebts.filter(d => d.person && txt.includes(normFa(d.person)));
          if (matchedDebts.length) {
            const pName = matchedDebts[0].person;
            const toMe = matchedDebts.filter(d => d.type === 'owed_to_me').reduce((s, d) => s + d.amount, 0);
            const byMe = matchedDebts.filter(d => d.type === 'owed_by_me').reduce((s, d) => s + d.amount, 0);
            const net = toMe - byMe;
            const msg = net > 0
              ? (pName + ' مبلغ ' + maskAmt(fmt(net)) + ' تومان به تو بدهکار است.')
              : (net < 0 ? ('تو مبلغ ' + maskAmt(fmt(Math.abs(net))) + ' تومان به ' + pName + ' بدهکاری.') : ('حساب تو و ' + pName + ' تسویه است '));
            return { kind: 'qa', answer: msg, actions: [{ label: 'باز کردن برنامه‌ریز', code: 'openPlan' }] };
          }
        }

        // ژ.۸) پرسش درباره یک اشتراک خاص (مثلاً «اشتراک کلاد چقدره؟» یا «کلاد کی تمدید میشه؟»)
        const hitSubQ = getSubs().find(s => s.title && txt.includes(normFa(s.title)));
        if (hitSubQ) {
          const tom = subAmountToToman(hitSubQ);
          const dLeft = daysUntilRenewDay(hitSubQ.renewDay);
          const qe = subMonthEntry(hitSubQ, curM);
          let stTxt = toFa(dLeft) + ' روز تا تمدید';
          if (qe) {
            const qPaid = Number(qe.paidAmount) || tom, qReimb = Number(qe.reimbAmount) || 0;
            if (qe.status === 'company') stTxt = 'این ماه شرکت مستقیم پرداخت کرد';
            else if (qe.status === 'personal') stTxt = 'این ماه از کارت خودت پرداخت شد (خرج شخصی' + (hitSubQ.companyCovered ? '؛ شرکت نپرداخت' : '') + ')';
            else if (qe.status === 'reimbursed' || qReimb > 0) stTxt = qReimb >= qPaid ? ('پرداختی‌ات کامل برگشت (' + maskAmt(fmt(qReimb)) + ' ت)') : ('بخشی برگشت: ' + maskAmt(fmt(qReimb)) + ' از ' + maskAmt(fmt(qPaid)) + ' ت؛ منتظر ' + maskAmt(fmt(qPaid - qReimb)) + ' ت دیگر');
            else stTxt = 'خودت پرداختی و منتظر بازپرداخت شرکت هستی (' + maskAmt(fmt(qPaid)) + ' ت طلب از شرکت)';
          }
          return { kind: 'qa', answer: 'اشتراک ' + hitSubQ.title + (hitSubQ.companyCovered ? ' (شرکتی)' : '') + ': ' + maskAmt(fmt(tom)) + ' ت/ماه، روز ' + toFa(hitSubQ.renewDay || 1) + '، ' + stTxt, actions: [{ label: 'اشتراک‌ها', code: 'openSubs' }] };
        }

        // د) جمع اشتراک‌ها
        if (/(?:اشتراک|اشتراک‌ها|اشتراکام)/.test(txt) && !/(?:اضافه|بساز|ثبت|جدید)/.test(txt)) {
          const st = getSubsTotalsToman();
          if (!st.count) return { kind: 'qa', answer: 'هنوز اشتراکی ثبت نکردی.' };
          return { kind: 'qa', answer: 'سهم شخصی تو از اشتراک‌ها (' + toFa(st.personalCount) + ' مورد): ماهانه ' + maskAmt(fmt(st.monthly)) + ' ت، سالانه ' + maskAmt(fmt(st.yearly)) + ' ت' + (st.companyCount > 0 ? (' (به‌جز ' + toFa(st.companyCount) + ' اشتراک شرکتی: ' + maskAmt(fmt(st.companyMonthly)) + ' ت/ماه)') : ''), actions: [{ label: 'باز کردن اشتراک‌ها', code: 'openSubs' }] };
        }

        // ذ.۰) موجودی باکس‌های پس‌انداز («توی باکس چقدر پول دارم؟»)
        if (/باکس/.test(txt)) {
          const boxGoals = getGoals().filter(g => g.mode === 'box');
          if (!boxGoals.length) return { kind: 'qa', answer: 'هنوز هیچ باکس پس‌اندازی تعریف نکردی.' };
          const hitB = boxGoals.find(g => txt.includes(normFa(g.title)));
          if (hitB) {
            const sv = Math.max(0, Number(hitB.savedAmount) || 0);
            const pct = hitB.target > 0 ? Math.min(100, Math.round((sv / hitB.target) * 100)) : 0;
            return { kind: 'qa', answer: 'موجودی باکس «' + hitB.title + '»: ' + maskAmt(fmt(sv)) + ' تومان (' + toFa(pct) + '٪ از هدف ' + maskAmt(fmt(hitB.target)) + ' ت)' };
          }
          const totBox = boxGoals.reduce((s, g) => s + Math.max(0, Number(g.savedAmount) || 0), 0);
          return { kind: 'qa', answer: 'جمع موجودی باکس‌ها: ' + maskAmt(fmt(totBox)) + ' تومان (' + boxGoals.map(g => g.title + ': ' + fmt(Math.max(0, Number(g.savedAmount) || 0))).join(' | ') + ')' };
        }

        // ذ) اهداف پس‌انداز (پشتیبانی کامل از باکس و کارت)
        if (/(?:هدف|اهداف)/.test(txt)) {
          const gs = getGoals();
          if (!gs.length) return { kind: 'qa', answer: 'هنوز هدف پس‌اندازی تعریف نکردی.' };
          const remMap = {};
          state.accounts.forEach(a => { remMap[a.name] = Math.max(0, (a.currentBalance || 0) - getLockedForCard(a.name)); });
          const summary = gs.map(g => {
            const tgt = Math.max(1, Number(g.target) || 1);
            let alloc = 0;
            if (g.mode === 'box') {
              alloc = Math.min(tgt, Math.max(0, Number(g.savedAmount) || 0));
            } else {
              const avail = remMap[g.card] || 0;
              alloc = Math.min(avail, tgt);
              remMap[g.card] = Math.max(0, avail - alloc);
            }
            const pct = Math.min(100, Math.round((alloc / tgt) * 100));
            return g.title + ': ' + toFa(pct) + '٪ (' + fmt(alloc) + ' از ' + fmt(g.target) + ' ت)';
          });
          return { kind: 'qa', answer: summary.join(' | ') };
        }

        // ر) جمع قفل‌شده‌ها
        if (txt.includes('قفل')) return { kind: 'qa', answer: 'جمع مبالغ قفل‌شده این ماه: ' + maskAmt(fmt(getTotalLockedThisMonth())) + ' تومان' };

        // ژ.۷) بیشترین بدهکار کیه؟ / چند تا کارفرما دارم؟
        if (/(?:بیشترین بدهکار|کی بیشتر بدهکار)/.test(txt)) {
          const debtors = state.clients.filter(c => c.balance > 0).sort((a, b) => b.balance - a.balance);
          if (!debtors.length) return { kind: 'qa', answer: 'هیچ کارفرمای بدهکاری نداری؛ همه تسویه هستند ' };
          return { kind: 'qa', answer: 'بیشترین بدهکار: ' + debtors[0].name + ' با ' + maskAmt(fmt(debtors[0].balance)) + ' تومان بدهی', actions: [{ label: 'پرونده ' + debtors[0].name + '', code: 'client:' + debtors[0].id }] };
        }
        if (/(?:چند تا کارفرما|چندتا کارفرما|تعداد کارفرما)/.test(txt)) {
          const debtCnt = state.clients.filter(c => c.balance > 0).length;
          return { kind: 'qa', answer: 'در کل ' + toFa(state.clients.length) + ' کارفرما داری (' + toFa(debtCnt) + ' مورد بدهکار).' };
        }

        // ز) حساب یک کارفرمای مشخص (کل + این ماه)
        if (matchedClient) {
          const co = state.clients.find(c => c.name === matchedClient);
          const b = co ? co.balance : 0;
          const mBilled = state.workItems.filter(w => w.client === matchedClient && monthKeyFromDate(w.date) === curM && (w.status === 'تحویل شده' || w.status === 'انجام شده')).reduce((s, w) => s + w.amount, 0);
          const balTxt = b > 0 ? ('کل بدهی به تو: ' + fmt(b) + ' ت') : (b < 0 ? ('بستانکار (پیش‌پرداخت): ' + fmt(Math.abs(b)) + ' ت') : 'تسویه کامل');
          return { kind: 'qa', answer: matchedClient + '، ' + balTxt + (mBilled > 0 ? ('، کارهای این ماه: ' + fmt(mBilled) + ' ت') : ''), actions: co ? [{ label: 'پرونده ' + matchedClient + '', code: 'client:' + co.id }] : [] };
        }

        // ژ) خرج شخصی، خرج یک کارت مشخص، کل خرج، درآمد و سود این ماه
        if (/(?:خرج شخصی|هزینه شخصی)/.test(txt)) {
          const pExp = netExpenseOf(state.transactions.filter(t => monthKeyFromDate(t.date) === curM), c => c !== 'تجهیزات و کار');
          return { kind: 'qa', answer: 'خرج شخصی خالص این ماه: ' + maskAmt(fmt(pExp)) + ' تومان' };
        }
        if (matchedAcc && /(?:خرج|هزینه)/.test(txt)) {
          const cExp = state.transactions.filter(t => t.type === 'هزینه' && t.fromAccount === matchedAcc && monthKeyFromDate(t.date) === curM).reduce((s, t) => s + Math.max(0, t.amount - companyCoveredAmount(t)), 0);
          return { kind: 'qa', answer: 'خرج این ماه از کارت ' + matchedAcc + ': ' + maskAmt(fmt(cExp)) + ' تومان' };
        }
        if (/(?:درآمد|سود)/.test(txt) && !/(?:آخرین|آخرم|بیشترین)/.test(txt)) {
          const mInc = realIncomeOf(state.transactions.filter(t => monthKeyFromDate(t.date) === curM));
          const mExp = monthNetExp(curM);
          if (/(?:سود)/.test(txt)) return { kind: 'qa', answer: 'پس‌انداز / سود خالص این ماه: ' + maskAmt(fmtSigned(mInc - mExp)) + ' تومان (درآمد: ' + fmt(mInc) + ' | خرج: ' + fmt(mExp) + ')' };
          return { kind: 'qa', answer: 'کل درآمد این ماه: ' + maskAmt(fmt(mInc)) + ' تومان' };
        }
        const askedCat = inferExpenseCategoryFromText(txt);
        if (askedCat && /(?:خرج|هزینه)/.test(txt)) {
          const catSum = state.transactions.filter(t => t.type === 'هزینه' && t.category !== 'قرض و دنگ' && monthKeyFromDate(t.date) === curM && t.category === askedCat).reduce((s, t) => s + t.amount, 0);
          return { kind: 'qa', answer: 'خرج «' + askedCat + '» در این ماه: ' + maskAmt(fmt(catSum)) + ' تومان' };
        }
        if (/(?:کل خرج|چقدر خرج|هزینه این ماه|خرجم)/.test(txt)) {
          return { kind: 'qa', answer: 'کل خرج خالص این ماه: ' + maskAmt(fmt(monthNetExp(curM))) + ' تومان' };
        }

        // ژ.۵) یادآوری‌ها و کارهای باقی‌مانده
        if (/(?:یادآوری|یادآور)/.test(txt)) {
          const rems = getReminders().filter(r => !r.done && !remMergedIntoBill(r));
          if (!rems.length) return { kind: 'qa', answer: 'هیچ یادآوری بازی نداری ' };
          return { kind: 'qa', answer: toFa(rems.length) + ' یادآوری باز داری: ' + rems.slice(0, 4).map(r => r.title + (r.dueDate ? (' (' + toFa(r.dueDate) + ')') : '')).join(' | '), actions: [{ label: 'باز کردن کارها', code: 'openTasks' }] };
        }

        // س) موجودی کارت مشخص، لیست همه کارت‌ها، یا کل موجودی
        if (matchedAcc) {
          const ao = state.accounts.find(a => a.name === matchedAcc);
          const bal = ao ? ao.currentBalance : 0;
          const lk = getLockedForCard(matchedAcc);
          return { kind: 'qa', answer: 'موجودی ' + matchedAcc + ': ' + fmtSigned(bal) + ' تومان' + (lk > 0 ? (' (قابل خرج: ' + fmtSigned(bal - lk) + '، قفل‌شده: ' + fmt(lk) + ')') : '') };
        }
        if (/(?:حسابام|کارت‌هام|کارتام|همه کارت|موجودی کارت)/.test(txt)) {
          const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
          if (!accs.length) return { kind: 'qa', answer: 'هنوز کارتی ثبت نکردی.' };
          return { kind: 'qa', answer: 'موجودی کارت‌ها: ' + accs.map(a => a.name + ': ' + maskAmt(fmtSigned(a.currentBalance || 0)) + ' ت').join(' | ') };
        }
        if (/(?:موجودی|چقدر پول|کل پول|دارایی|قابل خرج|بانک|حساب)/.test(txt)) {
          const tot = getActiveTotalBalance();
          return { kind: 'qa', answer: 'جمع کل موجودی: ' + fmtSigned(tot) + ' تومان، قابل خرج: ' + fmtSigned(tot - getTotalLockedThisMonth()) + ' تومان' };
        }
        const _mlQa = runVoiceMLDispatch(rawClause, txt, d, amt, accList, matchedAcc, matchedClient, defCard, _existingDebtGroup);
        if (_mlQa) return _mlQa;
        return { kind: 'qa', answer: 'دقیق متوجه نشدم؛ می‌تونی طبیعی بپرسی مثل «موجودی بلو چقدره؟»، «این ماه چقدر خرج کردم؟» یا «قسط‌هام چیه؟».' };
      }

      // -۲.۷۵) بازپرداخت اشتراک با صدا («شرکت پول کلاد رو ریخت به بلو» حتی بدون گفتن مبلغ!)
      if (/(?:بازپرداخت|شرکت|برگشت)/.test(txt) && /(?:ریخت|واریز|داد|برگردوند|پرداخت کرد|بازپرداخت)/.test(txt)) {
        const subsAll = getSubs();
        const hitSub = subsAll.find(s => txt.includes(normFa(s.title))) || (fuzzyFindName(txt, subsAll.map(s => s.title)) ? subsAll.find(s => s.title === fuzzyFindName(txt, subsAll.map(x => x.title))) : null);
        if (hitSub) {
          const _curMv = monthKeyFromDate(todayJalali());
          const _hv = getSubHistory(hitSub);
          const _openPaid = Object.keys(_hv).some(ym => _hv[ym].paidTxId && _hv[ym].status !== 'company' && (Number(_hv[ym].reimbAmount) || 0) < (Number(_hv[ym].paidAmount) || 0));
          // من چیزی نپرداخته‌ام → یعنی شرکت مستقیم پرداخت کرده (نه بازپرداخت، نه درآمد)
          if (hitSub.companyCovered && !_openPaid && !_hv[_curMv]) return { kind: 'subCompany', subId: hitSub.id, title: hitSub.title };
          const rAmt = amt > 0 ? amt : (Number(hitSub.lastPaidAmount) || subAmountToToman(hitSub));
          if (rAmt > 0) {
            return { kind: 'tx', date: d, type: 'درآمد', category: 'بازپرداخت هزینه', amount: rAmt, account: matchedAcc || hitSub.lastPaidCard || hitSub.card || defCard, notes: 'بازپرداخت اشتراک ' + hitSub.title, linkedSubId: hitSub.id };
          }
        }
      }

            // -۲.۸) تیک زدن پرداخت قسط قفل‌شده یا اشتراک با صدا («قسط مهر پرداخت شد» / «اشتراک کلاد پرداخت شد»)
      if (/(?:پرداخت\s*(?:شد|کردم|شدم)|واریز\s*کردم|تمدید\s*(?:شد|کردم)|(?:قسط|وام|اشتراک).*(?:دادم|زدم))/.test(txt)) {
        const curM = monthKeyFromDate(todayJalali());
        // حدس تقریبی فقط وقتی کلمه قسط/اشتراک در جمله هست (تا «۵۰۰ واریز کردم به مهر» قسط مهر حساب نشود)
        const allowFuzzy = /(?:قسط|وام|اشتراک|تمدید)/.test(txt);
        const unpaidSubs = getSubs().filter(s => s.active !== false && !subMonthEntry(s, curM));
        const unpaidLocks = getLockedBills().filter(b => billUnpaidMonths(b).length > 0);
        const hitSub = unpaidSubs.find(s => txt.includes(normFa(s.title))) || (allowFuzzy && fuzzyFindName(txt, unpaidSubs.map(s => s.title)) ? unpaidSubs.find(s => s.title === fuzzyFindName(txt, unpaidSubs.map(x => x.title))) : null);
        if (hitSub && (txt.includes('اشتراک') || !unpaidLocks.some(b => txt.includes(normFa(b.title))))) {
          return { kind: 'paySub', subId: hitSub.id, title: hitSub.title, amount: subAmountToToman(hitSub), card: hitSub.card || defCard };
        }
        const activeLocks = unpaidLocks;
        const hitLock = activeLocks.find(b => txt.includes(normFa(b.title))) || (allowFuzzy && fuzzyFindName(txt, activeLocks.map(b => b.title)) ? activeLocks.find(b => b.title === fuzzyFindName(txt, activeLocks.map(x => x.title))) : null);
        if (hitLock) {
          return { kind: 'payLocked', lockId: hitLock.id, title: hitLock.title, amount: hitLock.amount, card: hitLock.card || defCard };
        }
      }

      // -۲.۷) ثبت یادداشت سریع روی پرونده کارفرما («برای کارفرما یادداشت بذار ...»)
      if (matchedClient && /یادداشت/.test(txt) && /(?:بذار|بگذار|بنویس|ثبت|اضافه)/.test(txt)) {
        const nm = txt.match(/یادداشت\s*(?:بذار|بگذار|بنویس|ثبت\s*کن|اضافه\s*کن)?\s*(.+)$/);
        const noteBody = nm ? nm[1].replace(/^(?:که|اینکه|رو|را)\s+/, '').trim() : '';
        if (noteBody.length >= 2) {
          return { kind: 'clientNote', client: matchedClient, note: noteBody };
        }
      }

      // -۲.۶) ثبت حقوق ماهانه با یک جمله («حقوق این ماه واریز شد»)
      if (/حقوق/.test(txt) && /(?:واریز شد|اومد|آمد|گرفتم|ثبت)/.test(txt)) {
        const sc = getSalaryConfig();
        const salAmt = amt > 0 ? amt : (sc && sc.amount > 0 ? sc.amount : 0);
        const salAcc = matchedAcc || (sc && sc.account) || defCard;
        if (salAmt > 0) {
          return { kind: 'tx', date: d, type: 'درآمد', category: 'حقوق ماهانه', amount: salAmt, account: salAcc, notes: 'حقوق ماهانه' };
        }
      }

      // -۲.۵) افزودن اشتراک ماهانه با تومان، دلار یا یورو (مثلاً «اشتراک کلاد ۲۱.۴۲ یورو روز ۱۵»)
      if (/(?:اشتراک)/.test(txt) && !/(?:بازپرداخت|ریخت|برگشت|واریز)/.test(txt)) {
        const isEur = /(?:یورو|eur|€)/i.test(txt);
        const isUsd = !isEur && /(?:دلار|usd|\$)/i.test(txt);
        let subCur = isEur ? 'EUR' : (isUsd ? 'USD' : 'IRT');
        let subAmt = amt;
        if (isEur || isUsd) {
          const dm = toEn(txt).match(/(\d+(?:[.,/]\d+)?)\s*(?:یورو|دلار|eur|usd|€|\$)/i);
          if (dm) subAmt = Number(dm[1].replace(/[,/]/g, '.')) || 0;
        }
        if (subAmt > 0) {
          const dayM = toEn(txt).match(/روز\s*(\d{1,2})/);
          const renewDay = dayM ? Math.min(30, Math.max(1, parseInt(dayM[1], 10))) : 1;
          const sTitle = (' ' + txt + ' ')
            .replace(/(\d+(?:[.,/]\d+)?)\s*(?:یورو|دلار|eur|usd|میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/gi, ' ')
            .replace(/روز\s*\d{1,2}/g, ' ')
            .replace(/(?:^|\s)(?:اشتراک|ماهانه|اضافه|کن|بساز|ثبت|بذار|جدید|روی|کارت|از|به|با|بلو|مهر|مسکن|پس‌انداز|سود|تومان|تومن|یورو|دلار)(?=\s|$)/gi, ' ')
            .replace(/\s+/g, ' ').trim() || 'اشتراک ماهانه';
          return { kind: 'sub', title: sTitle, amount: subAmt, currency: subCur, renewDay: renewDay, card: matchedAcc || '' };
        }
      }

            // -۲) قفل کردن هزینه ثابت روی کارت (مثلاً «۲ میلیون برای دارو روی بلو قفل کن»)
      if (/(?:قفل کن|قفل|رزرو کن|رزرو)/.test(txt) && amt > 0) {
        const dayM = txt.match(/روز\s*(\d{1,2})/);
        const payDay = dayM ? Math.min(30, Math.max(1, parseInt(dayM[1], 10))) : 15;
        const title = (' ' + normalizeColloquialNums(txt) + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:یک|یه|دو|سه|چهار|پنج|قفل|کن|رزرو|برای|روی|تو|توی|از|کارت|بانک|بلو|مهر|مسکن|روز|هر\s*ماه)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        // v59: فقط وقتی حرف از قسط/ماهانه/روز است قسط ماهانه ساخته می‌شود؛ وگرنه یک قفل دلخواه یک‌باره
        if (!/(?:قسط|اقساط|ماهانه|هر\s*ماه|روز\s*\d)/.test(toEn(txt))) return { kind: 'customLock', title: title || 'مبلغ قفل‌شده', amount: amt, card: defCard };
        return { kind: 'lockedBill', title: title || 'هزینه قفل‌شده', amount: amt, card: defCard, payDay: payDay };
      }

      // -۱) ساخت هدف پس‌انداز متصل به کارت یا باکس بلو (مثلاً «هدف خرید دوربین ۵۰ میلیون باکس بلو»)
      if (txt.includes('هدف') && amt > 0) {
        const isBox = /باکس/.test(txt);
        const title = (' ' + txt + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:هدف|جدید|باکس|وصل|به|روی|برای|واسه|کارت|بانک|بلو|مهر|مسکن|پس‌انداز|سود|ثبت|بذار|بزار|بساز|اضافه|کن|تومان|تومن)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        const bluCard = accList.find(a => /بلو|blu/i.test(a));
        return {
          kind: 'goal',
          mode: isBox ? 'box' : 'card',
          title: title || 'هدف جدید',
          amount: amt,
          card: isBox ? (bluCard || matchedAcc || defCard) : (matchedAcc || accList.find(a => a.includes('پس')) || defCard)
        };
      }

      // -۰.۶) تحویل یک کار مشخص («ریلز ۱ آریا رو تحویل دادم» / «ریلز ۳ تحویل شد»)
      const deliverVerb = /(?:تحویل\s*شد|تحویل\s*دادم|تحویل\s*داده\s*شد|تموم\s*شد|ارسال\s*شد|انجام\s*شد)/.test(txt);
      if (deliverVerb && !/(?:همه|کل\s*کارها|کارهای)/.test(txt)) {
        const openW = (state.workItems || []).filter(w => isWorkOpen(w) && w.title && (!matchedClient || w.client === matchedClient));
        const titleHit = (w) => {
          const tt = normFa(w.title);
          const i = txt.indexOf(tt);
          if (i < 0) return 0;
          const nx = txt.charAt(i + tt.length);
          return /\d/.test(nx) ? 0 : tt.length; // «ریلز ۱» نباید «ریلز ۱۰» را بگیرد
        };
        let bestLen = 0, hits = [];
        openW.forEach(w => {
          const L = titleHit(w);
          if (L > bestLen) { bestLen = L; hits = [w]; } else if (L && L === bestLen) hits.push(w);
        });
        // عنوانی که فقط اسم نوع کار است («ویدیو») مشخص نیست
        if (hits.length && /^(?:ریلز|ویدیو|کلیپ|کار)$/.test(normFa(hits[0].title))) hits = [];
        if (hits.length === 1) {
          const hitW = hits[0];
          return { kind: 'deliverWork', workId: hitW.id, client: hitW.client, title: hitW.title, amount: Number(hitW.amount) || 0 };
        }
        if (hits.length > 1 && !matchedClient) {
          return { kind: 'qa', answer: 'چند کار باز با عنوان «' + hits[0].title + '» هست (' + hits.map(w => w.client).join('، ') + ')؛ اسم کارفرما را هم بگو.' };
        }
      }

      // -۰.۵) تحویل دادن کارهای در جریان یک کارفرما با صدا
      if (matchedClient && /(?:تحویل شد|تحویل دادم|تموم شد|ارسال شد)/.test(txt) && amt === 0) {
        return { kind: 'deliverClient', client: matchedClient, amount: 0, notes: 'ثبت تحویل کارهای در جریان ' + matchedClient };
      }

      // ۰) تنظیم مستقیم موجودی کارت (مثلاً «موجودی بلو رو بکن ۵ میلیون»)
      if (txt.includes('موجودی') && matchedAcc && amt >= 0 && /(?:بکن|بذار|بگذار|تنظیم|شد|هست|است)/.test(txt)) {
        return { kind: 'setBalance', account: matchedAcc, amount: amt, notes: 'تنظیم موجودی کارت ' + matchedAcc };
      }

      // ۰.۵) v62: ثبت قسط ماهانه از طریق دستیار صوتی (مثلاً «قسط گوشی ۲ میلیون یکم ماه آینده ۱۲ قسط از بلو»)
      if (/(?:قسط|اقساط|وام)/.test(txt) && amt > 0 && !/(?:یادآور|یادآوری|چک)/.test(txt) && !/(?:پرداخت\s*(?:شد|کردم)|دادم|زدم)/.test(txt)) {
        const enTxt = toEn(normalizeColloquialNums(txt));
        const curM = monthKeyFromDate(todayJalali());
        const isNextM = /(?:ماه\s*آینده|ماه\s*بعد)/.test(txt);
        const startM = isNextM ? nextMonthKey(curM) : (d !== todayJalali() && monthKeyFromDate(d) > curM ? monthKeyFromDate(d) : curM);
        let pDay = 15;
        const ordMap = { 'یکم': 1, 'اول': 1, 'دوم': 2, 'سوم': 3, 'چهارم': 4, 'پنجم': 5, 'ششم': 6, 'هفتم': 7, 'هشتم': 8, 'نهم': 9, 'دهم': 10, 'پانزدهم': 15, 'بیستم': 20, 'بیست و پنجم': 25, 'آخر': 29 };
        const dayNumM = enTxt.match(/روز\s*(\d{1,2})/);
        if (dayNumM) pDay = Math.min(30, Math.max(1, parseInt(dayNumM[1], 10)));
        else {
          for (const [ow, od] of Object.entries(ordMap)) {
            if (txt.includes(ow)) { pDay = od; break; }
          }
          if (d !== todayJalali()) {
            const dp = parseJalaliParts(d);
            if (dp && dp[2]) pDay = Math.min(30, dp[2]);
          }
        }
        const cntM = enTxt.match(/(\d{1,3})\s*(?:قسط|ماهه|ماه|عددی|تا)/);
        const totalCount = cntM ? parseInt(cntM[1], 10) : 0;
        const bTitle = (' ' + normalizeColloquialNums(txt) + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیونی|میلیون|ملیونی|ملیون|هزاری|هزار\s*(?:تومانی|تومنی|تومان|تومن|تون)?|تومانی|تومنی|تومن|تومان|تون|قسطی|قسط|ماهه|ماه)?/g, ' ')
          .replace(/(?:^|\s)(?:یه|یک|ی|ثبت|کن|اضافه|بساز|بذار|برای|واسه|از|روی|کارت|بانک|ماهانه|هر\s*ماه|ماه\s*آینده|ماه\s*بعد|روز|یکم|اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم|پانزدهم|بیستم|بلو|مهر|مسکن|ملت|ملی|صادرات|سامان|رفاه|پاسارگاد|تجارت|کشاورزی)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        return { kind: 'lockedBill', title: (bTitle && bTitle !== 'قسط') ? bTitle : 'قسط ماهانه', amount: amt, card: matchedAcc || defCard, payDay: pDay, totalCount: totalCount, startMonth: startM };
      }

      // ۱) یادآور تقویمی یا مالی با تاریخ مشخص (مثلاً «یادآوری تمدید بیمه برای ۲۵ آذر ثبت کن» یا «فردا یادم بنداز تمدید بیمه» یا «چک اجاره ۵ میلیون ۱۵ دی»)
      if (/(?:یادآور|یادآوری|یاداور|یاداوری|یادم\s*بنداز|یادداشت\s*تقویم|سررسید|چک)/.test(txt)) {
        const isCalOnly = amt <= 0 && !/(?:چک)/.test(txt);
        const title = toEn(txt)
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)/g, ' ')
          .replace(/(?:1[34]\d{2}\s*[\/\-.]\s*\d{1,2}\s*[\/\-.]\s*\d{1,2})/g, ' ')
          .replace(/(?:\d{1,2}\s*روز\s*(?:دیگر|دیگه|بعد|پیش|قبل))/g, ' ')
          .replace(/(?:\d{1,2}|یکم|اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم|یازدهم|دوازدهم|سیزدهم|چهاردهم|پانزدهم|شانزدهم|هفدهم|هجدهم|نوزدهم|بیستم|بیست و یکم|بیست و دوم|بیست و سوم|بیست و چهارم|بیست و پنجم|بیست و ششم|بیست و هفتم|بیست و هشتم|بیست و نهم|سی‌ام|سی ام)\s*(?:فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)/g, ' ')
          .replace(/(?:یادآوری|یادآور|یادم\s*بنداز|یادداشت\s*تقویم|سررسید|توی\s*تقویم|در\s*تقویم|تو\s*تقویم|ثبت\s*کن|اضافه\s*کن|بذار|بزار|بزن|بساز|جدید|تومان|تومن)/g, ' ')
          .replace(/(?:امروز|فردا|پس‌فردا|پس\s*فردا|هفته\s*بعد|هفته\s*آینده|از\s*کارت|از\s*بانک|روی\s*کارت|کارت|بانک)/g, ' ')
          .replace(/(?:^|\s)(?:برای|واسه|جهت|بابت|روز|تاریخ|به|رو|را)(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        return {
          kind: 'reminder',
          remKind: isCalOnly ? 'calendar' : 'financial',
          title: title || (isCalOnly ? 'یادآوری تقویمی' : 'یادآور مالی'),
          amount: isCalOnly ? 0 : amt,
          dueDate: d,
          card: isCalOnly ? '' : (matchedAcc || defCard)
        };
      }
      // ۲) حقوق ماهانه
      if (txt.includes('حقوق') && amt > 0) {
        return { kind: 'tx', date: d, type: 'درآمد', category: 'حقوق ماهانه', amount: amt, account: matchedAcc || accList.find(a => a.includes('مهر')) || defCard, notes: 'حقوق ماهانه' };
      }

      // ۳) v63.2: انتقال داخلی کارت‌به‌کارت + انتقال به/از اشخاص بیرونی (بدون خطای «خرج دارو = انتقال به مسکن»)
      if (amt > 0 && !matchedClient) {
        const hasExpenseCue = /(?:خرج|هزینه|خرید|خریدم|پول\s+دارو|دارو|درمان|غذا|ناهار|شام|کافه)/.test(txt);
        const hasTransferCue = /(?:انتقال|منتقل|کارت\s*به\s*کارت|کارت‌به‌کارت|بفرست|فرستادم|جابه‌جا|جابه\s*جا|زد\s*به|بزن\s*به|بریز\s*به|ریختم\s*به|واریز\s*به\s*کارت|زدم|واریز\s*کردم)/.test(txt);
        const normAccShort = (s) => normFa(s).replace(/[()\[\]«»]/g, ' ').replace(/^بانک\s+/, '').replace(/^(?:بلوبانک|بلو\s*بانک)$/, 'بلو').replace(/\s+/g, ' ').trim();
        const extractAccAliases = (accName) => {
          const raw = normFa(accName);
          const out = new Set();
          const base = normAccShort(raw);
          if (base) {
            out.add(base);
            const first = base.split(/\s+/)[0];
            if (first && first.length >= 2) out.add(first);
          }
          const parens = raw.match(/\(([^)]+)\)/g) || [];
          parens.forEach(p => {
            const inner = p.slice(1, -1).trim();
            if (inner.length >= 2) {
              out.add(inner);
              out.add(inner.replace(/[\u200c\s]+/g, ''));
            }
          });
          const typeWords = ['پس‌انداز', 'پس انداز', 'پسانداز', 'سود', 'جاری', 'حقوق', 'باکس', 'دلاری', 'کاری', 'شخصی'];
          typeWords.forEach(tw => {
            if (raw.includes(tw) || raw.replace(/[\u200c\s]+/g, '').includes(tw.replace(/[\u200c\s]+/g, ''))) {
              out.add(tw);
              out.add(tw.replace(/[\u200c\s]+/g, ''));
            }
          });
          return out;
        };
        const findAccStrict = (w) => {
          if (!w || w.length < 2) return '';
          const nw = normAccShort(w);
          const nwCompact = nw.replace(/[\u200c\s]+/g, '');
          return accList.find(a => normAccShort(a) === nw)
            || accList.find(a => extractAccAliases(a).has(nw) || extractAccAliases(a).has(nwCompact))
            || '';
        };
        // الف) اول انتقال داخلی بین کارت‌های خودم (فقط وقتی جمله خرج/خرید نیست یا فعل صریح انتقال دارد)
        if (!hasExpenseCue || hasTransferCue) {
          const fromM = txt.match(/از\s+(?:کارت\s+|بانک\s+|حساب\s+)?(پس\s+انداز|[^\s]+)/);
          const toM = txt.match(/(?:به|تو|توی|رو|روی)\s+(?:کارت\s+|بانک\s+|حساب\s+|باکس\s+)?(پس\s+انداز|[^\s]+)/);
          const fa = fromM ? findAccStrict(fromM[1]) : '';
          const ta = toM ? findAccStrict(toM[1]) : '';
          if (fa && ta && fa !== ta) {
            return { kind: 'transfer', date: d, amount: amt, fromAccount: fa, toAccount: ta, notes: 'انتقال داخلی' };
          }
        }
        // ب) انتقال به شخص بیرونی («۵۰۰ تومن از بلو به کارت شخص بیرونی منتقل شد»)
        const extOutM = txt.match(/(?:به\s*کارت|به\s*حساب|به\s+(?=آقای|خانم|اقای))\s*((?:آقای|خانم|اقای)\s+[^\s\d]+|[^\s\d]+)\s*(?:منتقل|انتقال|زدم|فرستادم|واریز|دادم|$)/);
        if (hasTransferCue && extOutM && extOutM[1]) {
          const person = extOutM[1].replace(/(?:خودم|من|کارت|حساب|بانک|کردم|شد)/g, '').trim();
          if (person.length >= 2 && !findAccStrict(person)) {
            return { kind: 'tx', date: d, type: 'هزینه', category: 'سایر', amount: amt, account: matchedAcc || defCard, notes: 'انتقال به ' + person };
          }
        }
        // ج) دریافتی از شخص بیرونی («شخص بیرونی ۵۰۰ تومن به کارت من زد»)
        const extInM = txt.match(/^((?:آقای|خانم|اقای)\s+[^\s\d]+)/);
        if (extInM && /(?:زد|ریخت|واریز|فرستاد|انتقال\s*داد|منتقل\s*کرد)/.test(txt)) {
          const person = extInM[1].trim();
          return { kind: 'tx', date: d, type: 'درآمد', category: 'درآمد متفرقه', amount: amt, account: matchedAcc || defCard, notes: 'واریز از ' + person };
        }
      }

      // ۴) دریافتی از کارفرما
      if (matchedClient && /(?:واریز|داد|دریافتی|تسویه|پرداخت کرد|ریخت|ریختن|فرستاد|زد به|کارت به کارت کرد)/.test(txt) && !/(?:ریلز|ویدیو|کلیپ)/.test(txt) && amt > 0) {
        return { kind: 'payment', date: d, client: matchedClient, amount: amt, toAccount: defCard, notes: '' };
      }

      // ۵) v62: ثبت کار/ویدیو زنجیره‌ای برای کارفرما با تشخیص خودکار تعرفه و عنوان («یه ویدیو با ادیت ساده برای ... ثبت کن به نام توپ تنیس»)
      const hasWorkKw = /(?:ریلز|ویدیو|کلیپ|ضبط|تجهیزات|پروژه|تسک|کار|سناریو|طراحی|ادیت|تدوین)/.test(txt);
      const hasNameCue = /(?:به\s*نام|به\s*اسم|با\s*عنوان|عنوانش|اسمش)/.test(txt);
      if (matchedClient && (hasWorkKw || hasNameCue) && !/(?:واریز|تسویه|پرداخت کرد|ریخت)/.test(txt)) {
        const _qWordMap = { 'یک': 1, 'یه': 1, 'دو': 2, 'سه': 3, 'چهار': 4, 'پنج': 5, 'شش': 6, 'شیش': 6, 'هفت': 7, 'هشت': 8, 'نه': 9, 'ده': 10 };
        const qM = toEn(txt).match(/(\d+|یک|یه|دو|سه|چهار|پنج|شش|شیش|هفت|هشت|نه|ده)\s*(?:تا|عدد)?\s*(?:ریلز|ویدیو|کلیپ|کار|پروژه)/);
        const qty = qM ? Math.max(1, _qWordMap[qM[1]] || parseInt(qM[1], 10) || 1) : 1;
        const prof = (state.clientProfiles || {})[matchedClient] || {};
        let matchedPreset = null;
        const presetsList = (state.presets || []).slice().sort((a, b) => normFa(b.label || '').length - normFa(a.label || '').length);
        for (const pr of presetsList) {
          const pl = normFa(pr.label || '');
          if (pl && txt.includes(pl)) { matchedPreset = pr; break; }
        }
        if (!matchedPreset) {
          const tierM = txt.match(/(?:ادیت|تدوین)?\s*(ساده|متوسط|حرفه‌ای|حرفه ای|پرو|ویژه|کوتاه|بلند|موشن)/);
          if (tierM) {
            const kw = normFa(tierM[1]);
            matchedPreset = presetsList.find(pr => normFa(pr.label || '').includes(kw)) || null;
          }
        }
        const unitAmt = amt > 0 ? amt : (matchedPreset ? (Number(matchedPreset.amount) || 0) : (prof.defaultVideoRate || 0));
        const status = /(?:تحویل\s*(?:شد|شده|دادم))/.test(txt) ? 'تحویل شده' : (/(?:انجام\s*شد)/.test(txt) ? 'انجام شده' : 'در حال ادیت');
        const wType = txt.includes('تجهیزات') ? 'اجاره تجهیزات' : (txt.includes('ضبط') && !/(?:ریلز|ویدیو|کلیپ)/.test(txt) ? 'روز ضبط' : (/(?:ریلز|ویدیو|کلیپ|ادیت|تدوین)/.test(txt) ? 'ویدیو' : (L('item') || 'کار')));
        let customTitle = '';
        const nameM = txt.match(/(?:به\s*نام|به\s*اسم|با\s*عنوان|عنوانش|اسمش)\s+(.+?)(?:\s+(?:ثبت\s*کن|اضافه\s*کن|بذار|بگذار|با\s*مبلغ|به\s*مبلغ|مهلت|ددلاین|تحویل\s*تا|برای|واسه)|$)/);
        if (nameM && nameM[1]) {
          customTitle = nameM[1].replace(/\s*(?:ثبت\s*کن|اضافه\s*کن|بذار|بگذار|باشه|هست|است)\s*$/g, '').trim();
        }
        let dueD = '';
        const dm = txt.match(/(?:مهلت|ددلاین|تحویل\s*تا|تا)\s*(امروز|فردا|پس‌فردا|پس فردا|\d{4}\/\d{1,2}\/\d{1,2})/);
        if (dm) {
          const dv = dm[1];
          if (dv === 'امروز') dueD = todayJalali();
          else if (dv === 'فردا') dueD = shiftJalaliDate(todayJalali(), 1);
          else if (dv.includes('پس')) dueD = shiftJalaliDate(todayJalali(), 2);
          else dueD = normalizeDateStr(dv);
        }
        const finalTitle = customTitle || prof.defaultVideoPrefix || (wType === 'ویدیو' ? 'ریلز' : wType);
        const noteStr = matchedPreset ? ('تعرفه: ' + matchedPreset.label) : '';
        return { kind: 'work', date: d, client: matchedClient, type: wType, title: finalTitle, qty: qty, status: status, amount: unitAmt, dueDate: dueD, notes: noteStr };
      }

      // ۵.۹) v1.3.0: تطبیق هوشمند ML برای جملات کوتاه یا مبهم (مثل «علی ۲ میلیون» یا «۵۰۰ تومن برای رضا»)
      if (amt > 0 && _existingDebtGroup && !matchedClient) {
        const _mlPre = runVoiceMLDispatch(rawClause, txt, d, amt, accList, matchedAcc, matchedClient, defCard, _existingDebtGroup);
        if (_mlPre) return _mlPre;
      }

      // ۶) هزینه یا درآمد معمولی
      if (amt > 0) {
        const isInc = /(?:بازپرداخت|درآمد|سود|واریز شد|واریز|ریختن|ریخت|اومد|آمد|گرفتم|برگشت|بزن رو)/.test(txt) && !/(?:خرج|هزینه|خرید|پرداخت|پیاده شدم|رفت واسه)/.test(txt);
        let cat = isInc ? 'درآمد متفرقه' : 'سایر';
        if (!isInc) {
          const inferred = inferExpenseCategoryFromText(txt);
          if (inferred) cat = inferred;
        } else {
          if (/(بازپرداخت|برگشت هزینه|پول اشتراک|شرکت.*ریخت|سهم شرکت)/.test(txt)) cat = 'بازپرداخت هزینه';
          else if (/(حقوق|ماهانه)/.test(txt)) cat = 'حقوق ماهانه';
          else if (/(سود|بانک)/.test(txt)) cat = 'سود بانکی';
          else if (/(پروژه|ویدیو|ادیت|ضبط|کارفرما)/.test(txt)) cat = 'درآمد پروژه';
        }
        const cleanedNote = (' ' + normalizeColloquialNums(txt) + ' ')
          .replace(/(\d+(?:\.\d+)?)\s*(?:میلیون|ملیون|هزار\s*(?:تومان|تومن|تون)?|تومن|تومان|تون)?/g, ' ')
          .replace(/(?:^|\s)(?:یک|یه|دو|سه|چهار|پنج|شش|هفت|هشت|نه|ده|یازده|دوازده|سیزده|چهارده|پانزده|پونزده|شانزده|شونزده|هفده|هجده|نوزده|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود|صد|دویست|سیصد|چهارصد|پانصد|پونصد|ششصد|شیشصد|هفتصد|هشتصد|نهصد|نوصد|نیم|میلیون|ملیون|هزار|تومان|تومن|تون)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)(?:پریروز|دیروز|امروز|فردا|پس‌فردا|بلوبانک|بلو\s*بانک|بانک\s*مهر|بانک\s*مسکن|بانک\s*بلو|بلو|مهر|مسکن|پس‌انداز|سود)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)(?:واریز\s*شد|واریز\s*کردم|واریز\s*کرد|واریز|خرج\s*شد|خرج\s*کردم|خرج|پرداخت\s*شد|پرداخت\s*کردم|پرداخت|درآمد|هزینه|مبلغ|پول|حسابم|حساب|کارتم|کارت|بانک|اومد|آمد|رفت|دادم|گرفتم|برگشت|شد|کردم|کرد|از|به|تو|توی|در|پیاده\s*شدم|ریختن|خریدم|برام|واسه|بابت|برای|رو|را|یه|با)(?=\s|$)/g, ' ')
          .replace(/(?:^|\s)و(?=\s|$)/g, ' ')
          .replace(/\s+/g, ' ').trim();
        const finalNote = cleanedNote.length >= 2 ? cleanedNote : (isInc ? 'واریز به حساب' : cat);
        return { kind: 'tx', date: d, type: isInc ? 'درآمد' : 'هزینه', category: cat, amount: amt, account: defCard, notes: finalNote };
      }
      const _mlFallback = runVoiceMLDispatch(rawClause, txt, d, amt, accList, matchedAcc, matchedClient, defCard, _existingDebtGroup);
      if (_mlFallback) return _mlFallback;
      return null;
    }

    let __lastVoiceParsedRaw = '';
    function clearAiVoiceInput() {
      stopVoiceRec();
      const inp = document.getElementById('aiInputText');
      if (inp) { inp.value = ''; inp.focus(); }
      const qa = document.getElementById('aiQaAnswer');
      if (qa) { qa.style.display = 'none'; qa.innerHTML = ''; }
      const pw = document.getElementById('aiPreviewWrap');
      if (pw) pw.style.display = 'none';
      aiParsedItems = [];
      const st = document.getElementById('aiMicStatus');
      if (st) st.textContent = 'روی میکروفون بزن یا دستور بنویس';
    }
    function runAiVoiceNow() {
      const inp = document.getElementById('aiInputText');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) { showToast('اول یک دستور بنویس یا با میکروفون بگو'); return; }
      if (aiParsedItems && aiParsedItems.length > 0 && __lastVoiceParsedRaw === txt) {
        commitAiParsedItems(false);
        return;
      }
      runAiParse(false);
      __lastVoiceParsedRaw = txt;
    }
    function parseIncompleteVoiceSlotFill(rawTxt) {
      const orig = normFa(rawTxt || '').trim();
      if (!orig || orig.length < 4) return null;
      const cards = getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name);
      const matchedCards = cards.filter(cn => orig.includes(normFa(cn)));
      const today = todayJalali();
      if (/(?:کارت\s*به\s*کارت|انتقال|جا\s*به\s*جا|جابجا|زدم\s*به|ریختم\s*به|منتقل)/.test(orig) && matchedCards.length >= 1) {
        return {
          kind: 'transfer',
          fromAccount: matchedCards[0] || (cards[0] || ''),
          toAccount: matchedCards[1] || (cards.find(c => c !== matchedCards[0]) || ''),
          amount: 0,
          date: today,
          notes: orig,
          missingFields: matchedCards.length < 2 ? ['amount', 'toAccount'] : ['amount']
        };
      }
      if (/(?:بدهی|بدهکار|طلبکار|قرض)/.test(orig)) {
        const isOwedToMe = /(?:طلبکار|قرض\s*دادم|بدهکاره|بهم\s*بده)/.test(orig);
        const pm = orig.match(/(?:به|از|بدهی|طلب)\s+([آ-یa-zA-Z]{2,20})/);
        const person = pm && !/^(?:این|اون|من|تو|خودم|کارت|حساب|بانک|اضافه|جدید)$/.test(pm[1]) ? pm[1] : '';
        return {
          kind: 'addDebt',
          debtType: isOwedToMe ? 'owed_to_me' : 'owed_by_me',
          person: person,
          amount: 0,
          card: matchedCards[0] || (cards[0] || ''),
          date: today,
          notes: orig,
          missingFields: person ? ['amount'] : ['person', 'amount']
        };
      }
      if (/(?:خریدم|خرج\s*کردم|پرداخت\s*کردم|دادم|گرفتم|هزینه|واریز\s*شد|اومد\s*به\s*حساب|حقوق)/.test(orig)) {
        const isInc = /(?:واریز\s*شد|اومد\s*به\s*حساب|حقوق|درآمد|گرفتم)/.test(orig) && !/(?:قرض\s*گرفتم)/.test(orig);
        const cat = isInc ? (orig.includes('حقوق') ? 'حقوق ماهانه' : 'درآمد متفرقه') : (typeof inferExpenseCategoryFromText === 'function' ? (inferExpenseCategoryFromText(orig) || 'سایر') : 'سایر');
        return {
          kind: 'tx',
          type: isInc ? 'درآمد' : 'هزینه',
          category: cat,
          account: matchedCards[0] || (cards[0] || ''),
          amount: 0,
          date: today,
          notes: orig,
          missingFields: ['amount']
        };
      }
      return null;
    }
    function runAiParse(silent) {
      stopVoiceRec();
      const raw = document.getElementById('aiInputText').value.trim();
      if (!raw) { if (!silent) showToast('ابتدا صحبت کن یا متنی بنویس'); return; }

      // پشتیبانی از چند دستور پشت‌سرهم (جدا شده با ویرگول، خط جدید، «هم» یا «و برای / و از»)
      const clauses = (function(str) {
        const numPrev = /(?:میلیون|ملیون|هزار|صد|دویست|سیصد|چهارصد|پانصد|پونصد|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود)$/;
        const startNext = /^(?:برای\s|از\s|قسط\s|حقوق\s|اشتراک\s|هدف\s|یادآور\s|\d+|یک\s|یه\s|دو\s|سه\s|چهار\s|پنج\s|شش\s|هفت\s|هشت\s|نه\s|ده\s|صد\s|دویست\s|سیصد\s|چهارصد\s|پانصد\s|پونصد\s)/;
        // «2,500,000» یا «۲٬۵۰۰٬۰۰۰» نباید در برش جمله‌ها خرد شود
        let prevS;
        do { prevS = str; str = str.replace(/([\d۰-۹٠-٩])[,٬]([\d۰-۹٠-٩]{3})(?![\d۰-۹٠-٩])/g, '$1$2'); } while (str !== prevS);
        const lines = str.split(/[،,\n]+/).map(s => s.trim()).filter(Boolean);
        const out = [];
        lines.forEach(line => {
          const parts = line.split(/\s+و\s+/);
          let cur = parts[0] || '';
          for (let i = 1; i < parts.length; i++) {
            const p = parts[i].trim();
            if (startNext.test(toEn(p)) && !numPrev.test(cur.trim())) {
              if (cur.trim()) out.push(cur.trim());
              cur = p;
            } else {
              cur += ' و ' + p;
            }
          }
          if (cur.trim()) out.push(cur.trim());
        });
        return out;
      })(raw);

      const tailDebtMatch = raw.match(/(بدهکارم|طلبکارم|قرض\s*دادم|قرض\s*گرفتم)\s*$/);
      const tailDebtVerb = tailDebtMatch ? tailDebtMatch[1] : '';
      const results = [];
      clauses.forEach(cl => {
        let cTxt = cl;
        if (tailDebtVerb && clauses.length > 1 && !/(?:بدهکارم|طلبکارم|دادم|گرفتم)/.test(cTxt) && /(?:به|از)\s+\S+/.test(cTxt)) {
          cTxt = cTxt + ' ' + tailDebtVerb;
        }
        const parsed = parseSingleVoiceClause(cTxt);
        if (Array.isArray(parsed)) parsed.forEach(x => { if (x) results.push(x); });
        else if (parsed) results.push(parsed);
      });

      if (!results.length) {
        const fallback = parseSingleVoiceClause(raw);
        if (Array.isArray(fallback)) fallback.forEach(x => { if (x) results.push(x); }); else if (fallback) results.push(fallback);
      }

      // v1.5.0: تکمیل هوشمند فیلد جاافتاده — به جای رد کردن جمله ناقص، بخش‌های فهمیده‌شده را پر کن و فقط فیلد جاافتاده را برجسته کن
      if (!results.length) {
        const partial = parseIncompleteVoiceSlotFill(raw);
        if (partial) results.push(partial);
      }

      if (!results.length) {
        aiParsedItems = [];
        document.getElementById('aiPreviewWrap').style.display = 'none';
        const qb = document.getElementById('aiQaAnswer');
        if (!silent && qb) {
          qb.style.display = 'block';
          qb.innerHTML =
            '<div style="font-size:12px;font-weight:700;margin-bottom:6px;">دقیق متوجه نشدم؛ یکی از این نمونه‌ها را امتحان کن:</div>' +
            '<div class="qa-actions-row" style="margin-top:4px;padding-top:6px;">' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'فردا چه برنامه‌ای داریم؟\')">فردا چه برنامه‌ای داریم؟</button>' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'این ماه چه قسط‌هایی دارم؟\')">قسط‌های این ماه</button>' +
              '<button type="button" class="qa-act-chip" onclick="setAiExample(\'وضعیتم چطوره؟\')">جمع‌بندی وضعیت</button>' +
            '</div>';
        }
        return;
      }

      const qaBox = document.getElementById('aiQaAnswer');
      const qaItem = results.find(r => r.kind === 'qa');
      if (qaItem) {
        if (qaBox) {
          const ansHtml = qaItem.html ? qaItem.html : ('<div style="white-space:pre-line;line-height:1.75;text-align:right;">' + escapeHtml(qaItem.answer) + '</div>');
          const actsHtml = (qaItem.actions && qaItem.actions.length)
            ? '<div class="qa-actions-row">' + qaItem.actions.map(a =>
                '<button type="button" class="qa-act-chip" onclick="runVoiceQaAction(\'' + escJsAttr(a.code) + '\')">' + escapeHtml(a.label) + '</button>'
              ).join('') + '</div>'
            : '';
          qaBox.innerHTML = ansHtml + actsHtml;
          qaBox.style.display = 'block';
        }
        document.getElementById('aiPreviewWrap').style.display = 'none';
        return;
      }
      if (qaBox) qaBox.style.display = 'none';
      aiParsedItems = results;
      document.getElementById('aiSummaryText').textContent = toFa(results.length) + ' مورد در ۰ ثانیه آماده شد (قابل ویرایش قبل از ثبت):';
      renderAiPreviewList();
      document.getElementById('aiPreviewWrap').style.display = 'block';
      const hasMissing = results.some(r => Array.isArray(r.missingFields) && r.missingFields.length && !(Number(r.amount) > 0));
      document.getElementById('aiMicStatus').textContent = hasMissing
        ? 'بقیه‌اش آماده است — فقط مبلغ جاافتاده را وارد کن و تأیید بزن'
        : 'آماده تأیید — اگر نیاز است عدد یا کارت را اصلاح کن';
      if (hasMissing) {
        setTimeout(() => {
          const inp = document.querySelector('#aiPreviewList input[inputmode="numeric"]');
          if (inp) { inp.style.borderColor = 'var(--warn)'; inp.focus(); inp.select(); }
        }, 80);
      }
    }

    function updateAiItemField(idx, field, val) {
      if (!aiParsedItems[idx]) return;
      if (field === 'amount') aiParsedItems[idx].amount = parseNum(val);
      else { aiParsedItems[idx][field] = val; if (field === 'category' && aiParsedItems[idx].notes) learnVoiceCategory(aiParsedItems[idx].notes, val); }
    }
    function toggleAiTxType(idx) {
      const it = aiParsedItems[idx];
      if (!it || it.kind !== 'tx') return;
      it.type = it.type === 'درآمد' ? 'هزینه' : 'درآمد';
      it.category = it.type === 'درآمد' ? 'درآمد متفرقه' : 'سایر';
      renderAiPreviewList();
    }

    function removeAiParsedItem(idx) {
      aiParsedItems.splice(idx, 1);
      if (!aiParsedItems.length) document.getElementById('aiPreviewWrap').style.display = 'none';
      else renderAiPreviewList();
    }

    function renderAiPreviewList() {
      const kindLabels = { work: 'کار / ویدیو', payment: 'دریافتی کارفرما', tx: 'تراکنش مالی', transfer: 'کارت‌به‌کارت', reminder: 'یادآور / قسط', setBalance: 'تنظیم موجودی کارت', lockedBill: 'قسط ماهانه (قفل‌شده)', customLock: 'رزرو مبلغ روی کارت', goal: 'هدف پس‌انداز', sub: 'اشتراک ماهانه', deliverClient: 'ثبت تحویل کار', deliverWork: 'تحویل یک کار', completeReminder: 'انجام یادآور', paySub: 'پرداخت اشتراک', subCompany: 'پرداخت شرکتی اشتراک', payLocked: 'پرداخت قسط قفل‌شده', clientNote: 'یادداشت کارفرما', undoLastTx: 'حذف آخرین ثبت', editLastTx: 'اصلاح آخرین ثبت', editItem: 'ویرایش مورد', addDebt: 'ثبت قرض / دنگ', settleDebt: 'تسویه قرض', settlePersonDebt: 'تسویه حساب شخص', deleteDebt: 'حذف قرض / بدهی', createTrip: 'ساخت سفر / دورهمی', addTripExpense: 'هزینه سفر', deleteTripExpense: 'حذف هزینه سفر', settleTripTransfer: 'تسویه سفر', boxAdjust: 'باکس هدف', setSpendCap: 'سقف خرج ماهانه', clarify: 'نیاز به انتخاب' };
      const accNames = getOrderedCards(state.accounts.filter(a => !a.archived)).map(a => a.name);
      document.getElementById('aiPreviewList').innerHTML = aiParsedItems.map((it, idx) => {
        const isCalRem = (it.kind === 'reminder' && (it.remKind === 'calendar' || !(Number(it.amount) > 0)));
        const kLbl = isCalRem ? 'یادآوری تقویمی' : (it.kind === 'reminder' ? 'یادآور مالی' : (kindLabels[it.kind] || it.kind));
        const _mf = Array.isArray(it.missingFields) ? it.missingFields : [];
        const _missAmt = _mf.includes('amount') && !(Number(it.amount) > 0);
        const _missBadge = _missAmt ? '<span style="font-size:10.5px;padding:2px 7px;border-radius:999px;background:rgba(245,158,11,0.18);color:var(--warn);font-weight:700;margin-right:6px;">فقط مبلغ را وارد کن</span>' : '';
        let desc = '';
        if (it.kind === 'work') desc = (it.client || '') + '، ' + toFa(it.qty || 1) + ' عدد ' + (it.title || it.type || 'ویدیو') + ' (' + (it.status || 'در حال ادیت') + ')، ' + toFa(it.date || '');
        else if (it.kind === 'payment') desc = (it.client || '') + '، ' + toFa(it.date || '');
        else if (it.kind === 'tx') desc = (it.type || 'هزینه') + '، ' + (it.category || '') + '، ' + toFa(it.date || '') + (it.notes ? '، ' + it.notes : '');
        else if (it.kind === 'transfer') desc = 'از ' + (it.fromAccount || '') + ' به ' + (it.toAccount || '') + '، ' + toFa(it.date || '');
        else if (it.kind === 'reminder') desc = (it.remKind === 'calendar' ? 'یادآوری تقویمی: ' : 'یادآور مالی: ') + (it.title || '') + '، تاریخ ' + toFa(it.dueDate || '');
        else if (it.kind === 'setBalance') desc = 'تنظیم موجودی نهایی کارت ' + (it.account || '');
        else if (it.kind === 'lockedBill') desc = (it.title || '') + '، کارت ' + (it.card || '') + '، روز ' + toFa(it.payDay || 15) + (it.totalCount ? ('، ' + toFa(it.totalCount) + ' قسط') : '') + (it.startMonth && it.startMonth > monthKeyFromDate(todayJalali()) ? ('، شروع ' + toFa(it.startMonth)) : '');
        else if (it.kind === 'customLock') desc = 'قفل ' + (it.title || '') + '، کارت ' + (it.card || '');
        else if (it.kind === 'goal') desc = (it.title || '') + (it.mode === 'box' ? '، باکس بلو بانک' : ('، متصل به ' + (it.card || '')));
        else if (it.kind === 'sub') desc = (it.title || '') + '، ' + formatSubOrigPrice(it) + '، روز ' + toFa(it.renewDay || 1);
        else if (it.kind === 'deliverClient') desc = 'تغییر وضعیت کارهای در جریان ' + (it.client || '') + ' به تحویل‌شده';
        else if (it.kind === 'deliverWork') desc = '«' + (it.title || '') + '» ' + (it.client || '') + ' به تحویل‌شده';
        else if (it.kind === 'completeReminder') desc = 'تیک یادآور «' + (it.title || '') + '» (بدون ثبت هزینه)';
        else if (it.kind === 'subCompany') desc = 'اشتراک «' + (it.title || '') + '» را شرکت مستقیم پرداخت کرد';
        else if (it.kind === 'paySub') desc = 'ثبت پرداخت اشتراک «' + (it.title || '') + '» از ' + (it.card || '');
        else if (it.kind === 'payLocked') desc = 'ثبت پرداخت قفل‌شده «' + (it.title || '') + '» از ' + (it.card || '');
        else if (it.kind === 'clientNote') desc = 'یادداشت برای ' + (it.client || '') + ': ' + (it.note || '');
        else if (it.kind === 'undoLastTx') desc = 'حذف آخرین تراکنش: ' + (it.title || '');
        else if (it.kind === 'editLastTx') desc = 'اصلاح آخرین تراکنش' + (it.newAccount ? (' به کارت ' + it.newAccount) : '') + (it.newAmount > 0 ? (' به مبلغ ' + fmt(it.newAmount) + ' ت') : '');
        else if (it.kind === 'addDebt') desc = (it.existingAccount ? 'اضافه به حساب ' : '') + (it.person || '') + ' · ' + (it.debtType === 'owed_to_me' ? 'طلب من' : 'بدهی من') + ' (' + fmt(it.amount) + ' ت' + (it.notes ? (' · ' + it.notes) : '') + (it.card ? (' · کارت ' + it.card) : '') + ')';
        else if (it.kind === 'deletePersonDebt') desc = 'حذف کل حساب قرض «' + (it.person || '') + '»';
        else if (it.kind === 'deleteTrip') desc = 'حذف سفر «' + (it.tripTitle || '') + '»';
        else if (it.kind === 'transferTrip') desc = 'انتقال دنگ سفر «' + (it.tripTitle || '') + '» به حساب اشخاص';
        else if (it.kind === 'setBudget') desc = 'تنظیم بودجه ماهانه «' + (it.category || '') + '» روی ' + fmt(it.amount) + ' تومان';
        else if (it.kind === 'setSpendCap') desc = it.amount > 0 ? ('تنظیم سقف خرج ماهانه روی ' + fmt(it.amount) + ' تومان') : 'حذف سقف خرج ماهانه (مخفی کردن نوار سقف)';
        else if (it.kind === 'addOvertime') desc = 'ثبت ' + toFa(it.hours || 0) + ' ساعت اضافه‌کاری' + (it.title ? (' (' + it.title + ')') : '');
        else if (it.kind === 'settleDebt' || it.kind === 'settlePersonDebt') desc = 'تسویه حساب ' + (it.person || '') + ' (' + fmt(it.amount) + ' ت' + (it.date ? (' · ' + toFa(it.date)) : '') + ')';
        else if (it.kind === 'deleteDebt') desc = 'حذف: ' + (it.person || '') + ' (' + fmt(it.amount) + ' ت' + (it.notes ? (' · ' + it.notes) : '') + ')';
        else if (it.kind === 'createTrip') desc = 'سفر «' + (it.title || '') + '» با ' + (it.members || []).join('، ');
        else if (it.kind === 'addTripExpense') desc = 'سفر «' + (it.tripTitle || '') + '»: ' + (it.title || '') + ' (' + fmt(it.amount) + ' ت · پرداخت ' + (it.paidBy || 'من') + ')';
        else if (it.kind === 'deleteTripExpense') desc = 'حذف هزینه «' + (it.expTitle || '') + '» از سفر «' + (it.tripTitle || '') + '»';
        else if (it.kind === 'settleTripTransfer') desc = 'تسویه در سفر «' + (it.tripTitle || '') + '»: ' + (it.from || '') + ' ← ' + (it.to || '') + ' (' + fmt(it.amount) + ' ت)';
        else if (it.kind === 'boxAdjust') desc = (it.sign > 0 ? 'واریز به باکس ' : 'برداشت از باکس ') + (it.title || '') + ' (' + fmt(it.amount) + ' ت)';
        else if (it.kind === 'clarify') {
          return '<div class="ai-item-card ai-clarify-card">' +
            '<div class="row-head"><span class="ai-kind-badge info">شفاف‌سازی هوشمند</span>' +
            '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button></div>' +
            '<div class="ai-clarify-q">' + escapeHtml(it.question || 'کدام مورد مدنظرت هست؟') + '</div>' +
            '<div class="ai-clarify-opts">' +
              (it.options || []).map((opt, oi) =>
                '<button type="button" class="ai-clarify-btn" onclick="pickVoiceClarifyOption(' + idx + ',' + oi + ')">' + escapeHtml(opt.label) + '</button>'
              ).join('') +
            '</div></div>';
        }
        else if (it.kind === 'editItem') {
          if (it.needsChoice && Array.isArray(it.candidates) && it.candidates.length) {
            return '<div class="ai-item-card">' +
              '<div class="row-head"><span class="row-title">کدام مورد را ویرایش کنم؟</span>' +
              '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button></div>' +
              '<div class="row-sub">چند مورد مشابه پیدا شد؛ یکی را انتخاب کن:</div>' +
              '<div class="ve-disambig-list">' +
                it.candidates.map(c => '<button type="button" class="ve-disambig-chip" onclick="pickVoiceEditCandidate(' + idx + ',\'' + escJsAttr(c.id) + '\')">' + escapeHtml(c.label) + '</button>').join('') +
              '</div></div>';
          }
          const diffs = (it.diffLines || []).map(df =>
            '<div class="ve-diff"><span>' + escapeHtml(df.field) + ':</span>' +
            '<span class="ve-old">' + escapeHtml(df.before) + '</span>' +
            '<span class="ve-arrow">به</span>' +
            '<span class="ve-new">' + escapeHtml(df.after) + '</span></div>'
          ).join('');
          return '<div class="ai-item-card">' +
            '<div class="row-head"><span class="row-title">' + escapeHtml(it.entityTitle || 'ویرایش مورد') + '</span>' +
            '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button></div>' +
            '<div class="row-sub">' + escapeHtml(it.targetLabel || '') + '</div>' +
            diffs +
          '</div>';
        }

        const accField = it.kind === 'payment' ? 'toAccount' : (((it.kind === 'reminder' && !isCalRem) || it.kind === 'lockedBill' || it.kind === 'customLock' || it.kind === 'goal') ? 'card' : ((it.kind === 'tx' || it.kind === 'setBalance') ? 'account' : ''));
        const accSelectHtml = accField
          ? '<select class="ai-edit-inp" onchange="updateAiItemField(' + idx + ',\'' + accField + '\',this.value)">' +
              accNames.map(a => '<option value="' + escapeHtml(a) + '"' + (it[accField] === a ? ' selected' : '') + '>' + escapeHtml(a) + '</option>').join('') +
            '</select>'
          : '<input type="text" class="ai-edit-inp" value="' + escapeHtml(it.notes || it.title || '') + '" placeholder="توضیح" oninput="updateAiItemField(' + idx + ',\'' + (it.kind === 'work' ? 'title' : 'notes') + '\',this.value)" />';

        const aiBadgeCls = (it.kind === 'tx' && it.type === 'درآمد') || it.kind === 'payment' ? 'inc'
          : (it.kind === 'tx' || it.kind === 'undoLastTx' ? 'exp'
          : (it.kind === 'lockedBill' || it.kind === 'reminder' || it.kind === 'sub' || it.kind === 'customLock' ? 'bill'
          : (it.kind === 'work' || it.kind === 'deliverClient' || it.kind === 'deliverWork' ? 'work' : 'info')));
        const aiAmtPreview = Number(it.amount) > 0 ? ('<span>' + fmt(it.amount) + ' ت</span>') : '';
        const aiAccPreview = (accField && it[accField]) ? ('<span>' + escapeHtml(it[accField]) + '</span>') : '';
        const aiDatePreview = (it.date || it.dueDate) ? ('<span>' + toFa(it.date || it.dueDate) + '</span>') : '';
        const previewStrip = (aiAmtPreview || aiAccPreview || aiDatePreview)
          ? '<div class="ai-preview-strip">' + [aiAmtPreview, aiAccPreview, aiDatePreview].filter(Boolean).join('<span class="ai-sep">·</span>') + '</div>'
          : '';
        if (isCalRem) {
          return '<div class="ai-item-card">' +
            '<div class="row-head"><span class="ai-kind-badge info">یادآوری تقویمی</span>' +
            '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button></div>' +
            '<div class="ai-preview-strip"><span>' + escapeHtml(it.title || 'یادآوری تقویمی') + '</span><span class="ai-sep">·</span><span>' + toFa(it.dueDate || '') + '</span></div>' +
            '<div class="ai-edit-row">' +
              '<input type="text" class="ai-edit-inp" value="' + escapeHtml(it.title || '') + '" placeholder="عنوان یادآوری" oninput="updateAiItemField(' + idx + ',\'title\',this.value)" />' +
              '<input type="text" class="ai-edit-inp" dir="ltr" value="' + escapeHtml(it.dueDate || '') + '" placeholder="۱۴۰۵/۰۹/۲۵" oninput="updateAiItemField(' + idx + ',\'dueDate\',this.value)" />' +
            '</div></div>';
        }
        return '<div class="ai-item-card">' +
          '<div class="row-head">' +
            '<span class="ai-kind-badge ' + aiBadgeCls + '">' + escapeHtml(kLbl) + '</span>' + _missBadge +
            '<button type="button" class="mini-btn del" onclick="removeAiParsedItem(' + idx + ')">حذف</button>' +
          '</div>' +
          previewStrip +
          '<div class="row-sub">' + escapeHtml(desc) + '</div>' +
          '<div class="ai-edit-row">' +
            '<input type="text" inputmode="numeric" dir="ltr" class="ai-edit-inp" value="' + (it.amount ? fmt(it.amount) : '') + '" placeholder="مبلغ (تومان)" oninput="formatMoneyInput(this); updateAiItemField(' + idx + ',\'amount\',this.value)" />' +
            accSelectHtml +
          '</div>' +
          (it.kind === 'tx'
            ? '<div class="ai-edit-row-3">' +
                '<button type="button" class="ai-type-btn ' + (it.type === 'درآمد' ? 'inc' : 'exp') + '" onclick="toggleAiTxType(' + idx + ')">' + (it.type === 'درآمد' ? '+ درآمد ⇄' : '− هزینه ⇄') + '</button>' +
                '<select class="ai-edit-inp" style="grid-column:span 2;" onchange="updateAiItemField(' + idx + ',\'category\',this.value)">' +
                  (it.type === 'درآمد' ? getIncomeCats() : getExpenseCats()).map(c => '<option value="' + escapeHtml(c) + '"' + (it.category === c ? ' selected' : '') + '>' + escapeHtml(c) + '</option>').join('') +
                '</select>' +
              '</div>'
            : '') +
        '</div>';
      }).join('');
    }

    function updateBatchTotal() {
      const el = document.getElementById('batchTotal');
      if (!el) return;
      const n = Math.min(30, Math.max(0, Math.round(parseNum(document.getElementById('bVidCount').value))));
      const vp = parseNum(document.getElementById('bVidPrice').value);
      const sf = parseNum(document.getElementById('bShootFee').value);
      const gf = parseNum(document.getElementById('bGearFee').value);
      const total = n * vp + sf + gf;
      const parts = [];
      if (n) parts.push(toFa(n) + ' ویدیو' + (vp ? ' × ' + fmt(vp) : ' (قیمت بعداً)'));
      if (sf) parts.push('ضبط ' + fmt(sf));
      if (gf) parts.push('تجهیزات ' + fmt(gf));
      if (!parts.length && !total) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span>جمع تقریبی این روز ضبط:</span><strong style="color:var(--primary);font-size:13.5px;">' + fmt(total) + ' تومان</strong></div>' +
        (parts.length ? '<div style="font-size:11px;color:var(--muted);margin-top:3px;">' + parts.join(' + ') + '</div>' : '');
    }
    function sanitizeVoiceItem(raw) {
      if (!raw || typeof raw !== 'object') return null;
      const it = Object.assign({}, raw);
      if (!['work', 'payment', 'tx', 'transfer', 'reminder', 'setBalance', 'lockedBill', 'customLock', 'goal', 'sub', 'deliverClient', 'deliverWork', 'completeReminder', 'paySub', 'subCompany', 'payLocked', 'clientNote', 'undoLastTx', 'editLastTx', 'editItem', 'addDebt', 'settleDebt', 'settlePersonDebt', 'deleteDebt', 'createTrip', 'addTripExpense', 'deleteTripExpense', 'settleTripTransfer', 'boxAdjust', 'deletePersonDebt', 'deleteTrip', 'transferTrip', 'setBudget', 'addOvertime', 'setSpendCap'].includes(it.kind)) return null;
      it.date = normalizeDateStr(it.date) || todayJalali();
      it.dueDate = normalizeDateStr(it.dueDate) || (it.kind === 'reminder' ? todayJalali() : '');
      it.amount = it.kind === 'sub' ? Math.max(0, Number(it.amount) || 0) : Math.max(0, Math.round(Number(it.amount) || 0));
      it.notes = String(it.notes || '').trim().slice(0, 180);
      if (it.kind === 'work') it.qty = Math.min(30, Math.max(1, parseInt(it.qty || 1, 10) || 1));
      return it;
    }

    function commitAiParsedItems(keepOpen) {
      if (!aiParsedItems.length) return;
      if (aiParsedItems.some(x => x && x.kind === 'clarify')) {
        showToast('اول یکی از گزینه‌های کارت شفاف‌سازی را انتخاب کن');
        return;
      }
      const d = todayJalali();
      const defCard = (getOrderedCards(state.accounts.filter(a => !a.archived))[0] || {}).name || 'بلو';
      let count = 0;
      aiParsedItems.map(sanitizeVoiceItem).filter(Boolean).forEach(it => {
        if (it.kind === 'work' && it.client) {
          const qty = Math.max(1, parseInt(it.qty || 1, 10) || 1);
          const unitAmt = Number(it.amount) || 0;
          for (let q = 0; q < qty; q++) {
            const title = qty > 1 ? ((it.title || 'ریلز') + ' ' + toFa(q + 1)) : (it.title || it.type || 'ویدیو');
            enqueueOp('addWorkItem', {
              id: genId('wk'), date: it.date || d, client: it.client, type: it.type || 'ویدیو',
              title: title, status: it.status || 'در حال ادیت', amount: unitAmt,
              dueDate: it.dueDate || '', notes: it.notes || ''
            }, '');
          }
          count++;
        } else if (it.kind === 'payment' && it.client && Number(it.amount) > 0) {
          enqueueOp('addPayment', {
            id: genId('pay'), date: it.date || d, client: it.client, linkedTxId: genId('tx'),
            amount: Number(it.amount), toAccount: it.toAccount || defCard, notes: it.notes || ''
          }, '');
          count++;
        } else if (it.kind === 'tx' && Number(it.amount) > 0) {
          const isInc = it.type === 'درآمد';
          const acc = it.account || defCard;
          const _vTxId = genId('tx'); setLastTrackedTxId(_vTxId); enqueueOp('addTransaction', { id: _vTxId, date: it.date || d, type: isInc ? 'درآمد' : 'هزینه',
            category: it.category || (isInc ? 'درآمد متفرقه' : 'سایر'),
            amount: Number(it.amount),
            fromAccount: isInc ? '' : acc,
            toAccount: isInc ? acc : '',
            notes: it.notes || ''
          }, ''); if (it.category === 'بازپرداخت هزینه') { const _rSid = it.linkedSubId || (getSubs().find(s => normFa(it.notes || '').includes(normFa(s.title))) || {}).id; if (_rSid) applySubReimbursementRecord(_rSid, it.amount, _vTxId, acc); }
          count++;
        } else if (it.kind === 'transfer' && Number(it.amount) > 0 && it.fromAccount && it.toAccount && it.fromAccount !== it.toAccount) {
          const toObjV = state.accounts.find(a => a.name === it.toAccount);
          enqueueOp('addTransaction', {
            id: genId('tx'), date: it.date || d, type: 'انتقال', category: (toObjV && toObjV.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
            amount: Number(it.amount), fromAccount: it.fromAccount, toAccount: it.toAccount,
            notes: it.notes || ''
          }, '');
          count++;
        } else if (it.kind === 'setBalance' && it.account) {
          const accObj = state.accounts.find(a => !a.archived && a.name === it.account);
          if (accObj) {
            const deltaFlow = (accObj.currentBalance || 0) - (accObj.initialBalance || 0);
            const newInitial = (Number(it.amount) || 0) - deltaFlow;
            enqueueOp('updateAccount', {
              id: accObj.id, name: accObj.name, type: accObj.type || 'کارت بانکی',
              initialBalance: newInitial, cardNumber: accObj.cardNumber || '', notes: accObj.notes || ''
            }, '');
            count++;
          }
        } else if (it.kind === 'lockedBill' && it.title && Number(it.amount) > 0) {
          const lb = getLockedBills();
          lb.push({ id: genId('lb'), title: it.title, amount: Number(it.amount), card: it.card || defCard, payDay: it.payDay || 15, locked: true, totalCount: Number(it.totalCount) || 0, paidBefore: 0, paidMonth: '', startMonth: it.startMonth || monthKeyFromDate(todayJalali()) });
          saveLockedBills(lb);
          count++;
        } else if (it.kind === 'customLock' && Number(it.amount) > 0) {
          const cls = getCustomLocks();
          cls.push({ id: genId('cl'), title: it.title || 'مبلغ قفل‌شده', amount: Number(it.amount), card: it.card || defCard, date: todayJalali() });
          saveCustomLocks(cls);
          count++;
        } else if (it.kind === 'goal' && it.title && Number(it.amount) > 0) {
          const gl = getGoals();
          gl.push({ id: genId('gl'), title: it.title, target: Number(it.amount), card: it.card || defCard, mode: it.mode || 'card', savedAmount: 0, locked: false, lockBasis: it.mode === 'box' ? 'saved' : 'target', lockAmount: 0 });
          saveGoals(gl);
          count++;
        } else if (it.kind === 'sub' && it.title && Number(it.amount) > 0) {
          const sl = getSubs();
          sl.push({ id: genId('sub'), title: it.title, amount: Number(it.amount), currency: it.currency || 'IRT', renewDay: Number(it.renewDay) || 1, card: it.card || '', active: true });
          saveSubs(sl);
          count++;
        } else if (it.kind === 'deliverClient' && it.client) {
          const ids = state.workItems.filter(w => w.client === it.client && isWorkReadyToDeliver(w)).map(w => w.id);
          if (ids.length) {
            enqueueOp('bulkDeliverClientEditing', { ids: ids }, '');
            count++;
          }
        } else if (it.kind === 'deliverWork' && it.workId) {
          const w = state.workItems.find(x => x.id === it.workId);
          if (isWorkOpen(w)) {
            enqueueOp('updateWorkStatus', { id: w.id, newStatus: 'تحویل شده', finalAmount: Number(it.amount) || w.amount }, '');
            count++;
          }
        } else if (it.kind === 'completeReminder' && it.remId) {
          markReminderPaid(it.remId, false);
          count++;
        } else if (it.kind === 'paySub' && it.subId) {
          paySubNow(it.subId);
          count++;
        } else if (it.kind === 'subCompany' && it.subId) {
          markSubCompanyDirectPaid(it.subId);
          count++;
        } else if (it.kind === 'payLocked' && it.lockId) {
          payLockedBill(it.lockId);
          count++;
        } else if (it.kind === 'clientNote' && it.client && it.note) {
          const m = getClientNotesMap();
          m[it.client] = m[it.client] ? (m[it.client] + '\n' + it.note) : it.note;
          try { localStorage.setItem(CNOTES_KEY, JSON.stringify(m)); } catch (e) {}
          queueCloudExtrasSync('clientNotes', m);
          count++;
        } else if (it.kind === 'addDebt' && it.person && it.amount > 0) {
          const dl = getDebts();
          const dDate = it.date || todayJalali();
          dl.unshift({ id: genId('db'), type: it.debtType || 'owed_to_me', person: it.person, amount: it.amount, card: it.card || '', date: dDate, dueDate: '', notes: it.notes || '', settled: false });
          saveDebts(dl);
          if (it.card) {
            const isLend = (it.debtType || 'owed_to_me') === 'owed_to_me';
            enqueueOp('addTransaction', { id: genId('tx'), date: dDate, type: isLend ? 'هزینه' : 'درآمد', category: 'قرض و دنگ', fromAccount: isLend ? it.card : '', toAccount: isLend ? '' : it.card, client: '', amount: it.amount, notes: (isLend ? 'قرض به ' : 'قرض از ') + it.person + (it.notes ? ('، ' + it.notes) : '') }, '');
          }
          count++;
        } else if (it.kind === 'settleDebt' && it.debtId) {
          settleDebt(it.debtId, it.card || '__none__', it.date || todayJalali());
          count++;
        } else if (it.kind === 'settlePersonDebt' && it.personKey) {
          const g = groupDebtsByPerson(getDebts()).find(x => x.key === it.personKey);
          if (g) applyPersonDebtSettlement(g.key, Math.abs(g.net) || 0, it.date || todayJalali(), it.card || '');
          count++;
        } else if (it.kind === 'deleteDebt' && it.debtId) {
          deleteDebt(it.debtId);
          count++;
        } else if (it.kind === 'deletePersonDebt' && it.personKey) {
          deletePersonAllDebts(it.personKey);
          count++;
        } else if (it.kind === 'deleteTrip' && it.tripId) {
          deleteTrip(it.tripId);
          count++;
        } else if (it.kind === 'transferTrip' && it.tripId) {
          transferTripBalancesToPersons(it.tripId);
          count++;
        } else if (it.kind === 'setBudget' && it.category && it.amount > 0) {
          const bAll = (typeof getBudgets === 'function') ? Object.assign({}, getBudgets()) : {};
          bAll[it.category] = it.amount;
          if (typeof v55SetObj === 'function' && typeof BUDGETS_KEY !== 'undefined') v55SetObj(BUDGETS_KEY, bAll);
          if (typeof renderBudgetsInline === 'function') renderBudgetsInline();
          count++;
        } else if (it.kind === 'setSpendCap') {
          const sc = Object.assign({ amount: 0, account: defCard, payDay: 0, note: 'حقوق ماهانه', monthlySpendCap: 0, monthlySavingsTarget: 0 }, (typeof getSalaryConfig === 'function' ? getSalaryConfig() : {}));
          sc.monthlySpendCap = Math.max(0, Number(it.amount) || 0);
          try { localStorage.setItem('cutkif_salary_cfg', JSON.stringify(sc)); } catch (e) {}
          if (typeof queueCloudExtrasSync === 'function') queueCloudExtrasSync('appExtras', getAppExtrasObj());
          if (typeof renderDailyAllowanceCard === 'function') renderDailyAllowanceCard();
          count++;
        } else if (it.kind === 'addOvertime' && Number(it.hours) > 0) {
          const ov = (typeof getOvertimeLogs === 'function') ? getOvertimeLogs() : [];
          ov.unshift({ id: genId('ov'), title: it.title || 'اضافه‌کاری', hours: Number(it.hours), amount: Number(it.amount) || 0, date: it.date || d });
          if (typeof saveOvertimeLogs === 'function') saveOvertimeLogs(ov);
          count++;
        } else if (it.kind === 'createTrip' && it.title) {
          const trs = getTrips();
          trs.unshift({ id: genId('trp'), title: it.title, date: it.date || todayJalali(), members: it.members || ['من'], expenses: [], settlements: [] });
          saveTrips(trs);
          count++;
        } else if (it.kind === 'addTripExpense' && it.tripId && it.amount > 0) {
          const trs = getTrips();
          const t = trs.find(x => x.id === it.tripId);
          if (t) {
            if (!Array.isArray(t.expenses)) t.expenses = [];
            t.expenses.unshift({ id: genId('texp'), title: it.title || 'هزینه سفر', amount: it.amount, paidBy: it.paidBy || 'من', splitBetween: it.splitBetween || t.members, date: it.date || todayJalali() });
            saveTrips(trs);
          }
          count++;
        } else if (it.kind === 'deleteTripExpense' && it.tripId && it.expId) {
          deleteTripExpense(it.tripId, it.expId);
          count++;
        } else if (it.kind === 'settleTripTransfer' && it.tripId) {
          const trs = getTrips();
          const t = trs.find(x => x.id === it.tripId);
          if (t) {
            if (!Array.isArray(t.settlements)) t.settlements = [];
            t.settlements.unshift({ id: genId('tset'), from: it.from, to: it.to, amount: it.amount, date: it.date || todayJalali(), card: it.card || '' });
            saveTrips(trs);
          }
          count++;
        } else if (it.kind === 'boxAdjust' && it.goalId && it.amount > 0) {
          const gl = getGoals();
          const g = gl.find(x => x.id === it.goalId);
          if (g) { g.savedAmount = Math.max(0, (Number(g.savedAmount) || 0) + ((it.sign || 1) * it.amount)); saveGoals(gl); }
          count++;
        } else if (it.kind === 'undoLastTx' && it.txId) {
          if (deleteTxSmart(it.txId, 'آخرین تراکنش حذف شد')) count++;
        } else if (it.kind === 'editItem' && it.targetId && !it.needsChoice) {
          if (applyVoiceEditItem(it)) count++;
        } else if (it.kind === 'editLastTx' && it.txId && it.orig) {
          const o = it.orig;
          const isExp = o.type === 'هزینه';
          const isInc = o.type === 'درآمد';
          if (updateTxSmart({
            id: o.id,
            date: o.date,
            type: o.type,
            category: o.category,
            fromAccount: isExp ? (it.newAccount || o.fromAccount) : o.fromAccount,
            toAccount: isInc ? (it.newAccount || o.toAccount) : o.toAccount,
            client: o.client || '',
            amount: it.newAmount > 0 ? it.newAmount : o.amount,
            notes: o.notes || ''
          }, 'آخرین تراکنش اصلاح شد')) count++;
        } else if (it.kind === 'reminder' && it.title) {
          const list = getReminders();
          const isCal = it.remKind === 'calendar' || (Number(it.amount) || 0) <= 0;
          list.push({
            id: genId('rem'), kind: isCal ? 'calendar' : 'financial', title: it.title, amount: isCal ? 0 : (Number(it.amount) || 0),
            dueDate: it.dueDate || d, card: isCal ? '' : (it.card || defCard), locked: false, linkedBillId: '', linkedDebtId: '', linkedWorkId: '', done: false, autoMerged: false
          });
          saveReminders(list);
          count++;
        }
      });
      renderHomeDueBanner();
      renderReminders();
      if (typeof renderLockedBills === 'function') renderLockedBills();
      if (typeof renderGoals === 'function') renderGoals();
      if (document.getElementById('miniCalSheet') && document.getElementById('miniCalSheet').classList.contains('open') && typeof renderMiniCal === 'function') renderMiniCal();
      document.getElementById('aiInputText').value = '';
      aiParsedItems = [];
      document.getElementById('aiPreviewWrap').style.display = 'none';
      renderHome();
      if (!keepOpen) closeSheet('aiVoiceSheet');
      else document.getElementById('aiMicStatus').textContent = 'ثبت شد دستور بعدی را بگو یا بنویس';
      showToast(toFa(count) + ' مورد با موفقیت ثبت شد');
    }




    // ==================== ۶. مبالغ قفل‌شده (Safe-to-Spend)، اهداف پس‌انداز، یادداشت کارفرما و شروع ماه ====================
    const LOCKED_KEY = 'cutkif_locked_bills_v1';
    const GOALS_KEY = 'cutkif_goals_v1';
    const CNOTES_KEY = 'cutkif_client_notes_v1';
    const VLEARN_KEY = 'cutkif_voice_learn_v1';

    // ==================== همگام‌سازی کامل ابری با تب برنامه‌ریزی و یادآورها ====================
    const CLOUD_MIGRATED_KEY = 'cutkif_cloud_migrated_v23';
    let __cloudExtrasTimer = null;

    function getClientNotesMap() {
      try { const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; }
    }

    function getAppExtrasObj() {
      let invCard = '';
      try { invCard = localStorage.getItem(INV_CARD_KEY) || ''; } catch (e) {}
      return Object.assign({
        salaryCfg: getSalaryConfig(),
        cardOrder: getSavedCardOrder(),
        clientOrderSettled: getSavedClientOrder(),
        safeMode: isSafeModeOn(),
        voiceLearn: getLearnedCatMap(),
        invCard: invCard,
        customCats: getCustomCats(),
        fxRates: getFxRates(),
        brandName: getInvoiceBrandName(),
        customLocks: lsGetArrayCached(CUSTOM_LOCKS_KEY),
        overtimeLogs: lsGetArrayCached(OVERTIME_KEY),
        archivedWorks: Array.from(getArchivedWorkSet()),
        cardHolders: getCardHoldersMap(),
        defaultCardHolder: getDefaultCardHolder(),
        cardDaily: getCardDailyMap(),
        showGregorian: isShowGregorianEnabled(),
        accentColor: getAccentColor(),
        cardColors: getCardColorsMap(),
        clientWorkModels: getClientWorkModelsMap(),
        voiceFab: isVoiceFabEnabled(),
        fixedSalaryEnabled: isFixedSalaryEnabled(),
        overtimeHourlyRate: getOvertimeHourlyRate(),
        overtimeCutoffDay: getOvertimeCutoffDay(),
        overtimeSettled: getOvertimeSettledMap(),
        useSalaryCycle: isFinanceCycleBySalaryEnabled(),
        trips: lsGetArrayCached(TRIPS_KEY)
      }, (typeof v55ExtrasObj === 'function' ? v55ExtrasObj() : {}));
    }

    // ==================== v74 (B9): ادغام آیتم‌به‌آیتم همگام‌سازی ابری ====================
    const TOMBSTONE_TTL_MS = 90 * 24 * 60 * 60 * 1000;
    function itemContentSignature(it) {
      if (!it || typeof it !== 'object') return '';
      const keys = Object.keys(it).filter(k => k !== 'updatedAt' && k !== 'deleted').sort();
      const clean = {};
      keys.forEach(k => { clean[k] = it[k]; });
      try { return JSON.stringify(clean); } catch (e) { return ''; }
    }
    function getActiveSectionArray(key) {
      return lsGetArrayCached(key).filter(x => x && !x.deleted);
    }
    function saveMergedSectionArray(key, nextActiveArr) {
      const now = Date.now();
      const prevRaw = lsGetArrayCached(key);
      const prevById = new Map();
      prevRaw.forEach(x => { if (x && x.id) prevById.set(x.id, x); });
      const nextIds = new Set();
      const out = [];

      (Array.isArray(nextActiveArr) ? nextActiveArr : []).forEach(rawItem => {
        if (!rawItem || typeof rawItem !== 'object') return;
        const item = Object.assign({}, rawItem);
        if (!item.id) item.id = genId('it');
        nextIds.add(item.id);
        delete item.deleted;
        const old = prevById.get(item.id);
        if (!old || old.deleted || itemContentSignature(old) !== itemContentSignature(item)) {
          item.updatedAt = now;
        } else {
          item.updatedAt = Number(old.updatedAt) || now;
        }
        out.push(item);
      });

      prevRaw.forEach(old => {
        if (!old || !old.id || nextIds.has(old.id)) return;
        if (!old.deleted) {
          out.push(Object.assign({}, old, { deleted: true, updatedAt: now }));
        } else {
          const ts = Number(old.updatedAt) || 0;
          if (!ts || (now - ts) < TOMBSTONE_TTL_MS) out.push(old);
        }
      });

      lsSetArrayCached(key, out);
      return out;
    }
    function mergeCloudSectionArrays(localRaw, serverRaw) {
      const now = Date.now();
      const locArr = Array.isArray(localRaw) ? localRaw : [];
      const srvArr = Array.isArray(serverRaw) ? serverRaw : [];
      const locMap = new Map();
      const srvMap = new Map();
      const order = [];
      const seen = new Set();

      const addKey = (id) => { if (id && !seen.has(id)) { seen.add(id); order.push(id); } };
      srvArr.forEach(x => { if (x && x.id) { srvMap.set(x.id, x); addKey(x.id); } });
      locArr.forEach(x => { if (x && x.id) { locMap.set(x.id, x); addKey(x.id); } });

      let needsUpload = false;
      const merged = [];

      order.forEach(id => {
        const loc = locMap.get(id);
        const srv = srvMap.get(id);
        let winner = null;
        if (loc && !srv) {
          winner = loc;
          needsUpload = true;
        } else if (srv && !loc) {
          winner = srv;
        } else if (loc && srv) {
          const locTs = Number(loc.updatedAt) || 0;
          const srvTs = Number(srv.updatedAt) || 0;
          if (locTs > srvTs) {
            winner = loc;
            needsUpload = true;
          } else if (srvTs > locTs) {
            winner = srv;
          } else {
            if (!!loc.deleted !== !!srv.deleted) {
              winner = loc.deleted ? loc : srv;
              if (loc.deleted && !srv.deleted) needsUpload = true;
            } else {
              winner = srv;
            }
          }
        }
        if (winner) {
          if (winner.deleted && winner.updatedAt && (now - Number(winner.updatedAt)) >= TOMBSTONE_TTL_MS) return;
          merged.push(winner);
        }
      });

      return { merged, needsUpload };
    }

    function queueCloudExtrasSync(section, data) {
      if (!config.apiUrl || !config.secretKey) return;
      offlineQueue = offlineQueue.filter(op => !(op.action === 'syncCloudExtras' && op.payload && op.payload.section === section));
      offlineQueue.push({
        id: genId('op'),
        action: 'syncCloudExtras',
        payload: { section: section, data: data },
        createdAt: Date.now()
      });
      saveStorage();
      if (__cloudExtrasTimer) clearTimeout(__cloudExtrasTimer);
      __cloudExtrasTimer = setTimeout(() => {
        __cloudExtrasTimer = null;
        if (navigator.onLine) syncNow(false);
      }, 450);
    }

    function hasPendingCloudSection(section) {
      return offlineQueue.some(op => op.action === 'syncCloudExtras' && op.payload && op.payload.section === section);
    }

    function applyCloudExtrasFromServer(extras) {
      if (!extras || typeof extras !== 'object') return;
      let migrated = false;
      invalidateAllLsCaches();
      try { migrated = localStorage.getItem(CLOUD_MIGRATED_KEY) === '1'; } catch (e) {}

      // 1 تا 5: ادغام آیتم‌به‌آیتم (برنده = updatedAt جدیدتر، بدون پاک کردن تغییرات دستگاه دیگر)
      const mergeSections = [
        ['reminders', REM_KEY],
        ['lockedBills', LOCKED_KEY],
        ['goals', GOALS_KEY],
        ['debts', DEBTS_KEY],
        ['subscriptions', SUBS_KEY]
      ];
      mergeSections.forEach(([sec, lsKey]) => {
        if (!Array.isArray(extras[sec])) return;
        const localRaw = lsGetArrayCached(lsKey);
        const srvRaw = extras[sec];
        if (srvRaw.length === 0 && !migrated && localRaw.length > 0) {
          queueCloudExtrasSync(sec, localRaw);
          return;
        }
        const res = mergeCloudSectionArrays(localRaw, srvRaw);
        lsSetArrayCached(lsKey, res.merged);
        if (res.needsUpload) queueCloudExtrasSync(sec, res.merged);
      });

      // 4. یادداشت کارفرماها
      if (!hasPendingCloudSection('clientNotes') && extras.clientNotes && typeof extras.clientNotes === 'object') {
        const srvKeys = Object.keys(extras.clientNotes);
        const locNotes = getClientNotesMap();
        if (srvKeys.length > 0 || migrated) {
          try { localStorage.setItem(CNOTES_KEY, JSON.stringify(extras.clientNotes)); } catch (e) {}
        } else if (Object.keys(locNotes).length > 0) {
          queueCloudExtrasSync('clientNotes', locNotes);
        }
      }

      // 4.5 قفل‌های دلخواه (ادغام آیتم‌به‌آیتم حتی در صورت وجود صف محلی)
      if (extras.appExtras && typeof extras.appExtras === 'object' && Array.isArray(extras.appExtras.customLocks)) {
        const clRes = mergeCloudSectionArrays(lsGetArrayCached(CUSTOM_LOCKS_KEY), extras.appExtras.customLocks);
        lsSetArrayCached(CUSTOM_LOCKS_KEY, clRes.merged);
        if (clRes.needsUpload) queueCloudExtrasSync('appExtras', getAppExtrasObj());
      }
      if (extras.appExtras && typeof extras.appExtras === 'object' && Array.isArray(extras.appExtras.overtimeLogs)) {
        const otRes = mergeCloudSectionArrays(lsGetArrayCached(OVERTIME_KEY), extras.appExtras.overtimeLogs);
        lsSetArrayCached(OVERTIME_KEY, otRes.merged);
        if (otRes.needsUpload) queueCloudExtrasSync('appExtras', getAppExtrasObj());
      }
      if (extras.appExtras && typeof extras.appExtras === 'object' && Array.isArray(extras.appExtras.trips)) {
        const trRes = mergeCloudSectionArrays(lsGetArrayCached(TRIPS_KEY), extras.appExtras.trips);
        lsSetArrayCached(TRIPS_KEY, trRes.merged);
        if (trRes.needsUpload) queueCloudExtrasSync('appExtras', getAppExtrasObj());
      }

      // 5. تنظیمات تکمیلی اپ (حقوق، چیدمان کارت، حالت قابل خرج، دیکشنری صوتی، کارت فاکتور)
      if (!hasPendingCloudSection('appExtras') && extras.appExtras && typeof extras.appExtras === 'object') {
        const ae = extras.appExtras;
        const hasSrvExtras = Object.keys(ae).length > 0;
        if (hasSrvExtras) {
          try {
            if (ae.salaryCfg && typeof ae.salaryCfg === 'object') localStorage.setItem('cutkif_salary_cfg', JSON.stringify(ae.salaryCfg));
            if (Array.isArray(ae.cardOrder)) localStorage.setItem('cutkif_card_order', JSON.stringify(ae.cardOrder));
            if (Array.isArray(ae.clientOrderSettled)) localStorage.setItem(CLIENT_ORDER_KEY, JSON.stringify(ae.clientOrderSettled));
            if (typeof ae.safeMode === 'boolean') localStorage.setItem('cutkif_safe_mode', ae.safeMode ? '1' : '0');
            if (ae.voiceLearn && typeof ae.voiceLearn === 'object') localStorage.setItem(VLEARN_KEY, JSON.stringify(ae.voiceLearn));
            if (typeof ae.invCard === 'string' && ae.invCard) localStorage.setItem(INV_CARD_KEY, ae.invCard);
            if (ae.customCats && typeof ae.customCats === 'object') localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(ae.customCats));
            if (ae.fxRates && typeof ae.fxRates === 'object' && (ae.fxRates.usd || ae.fxRates.eur)) {
              const localFx = getFxRates();
              const srvTs = ae.fxRates.updatedAt ? Date.parse(ae.fxRates.updatedAt) : 0;
              const locTs = localFx.updatedAt ? Date.parse(localFx.updatedAt) : 0;
              const srvValid = (!ae.fxRates.usd || isValidFxRateVal(ae.fxRates.usd)) && (!ae.fxRates.eur || isValidFxRateVal(ae.fxRates.eur));
              if (srvValid && (!(localFx.usd > 0 || localFx.eur > 0) || (srvTs > 0 && (!locTs || srvTs >= locTs)))) {
                localStorage.setItem(FX_KEY, JSON.stringify(ae.fxRates));
              }
            }
            if (ae.cardColors && typeof ae.cardColors === 'object') localStorage.setItem(CARD_COLORS_KEY, JSON.stringify(ae.cardColors));
            if (typeof ae.brandName === 'string' && ae.brandName.trim() && ae.brandName.trim().toLowerCase() !== 'cutkif') localStorage.setItem('cutkif_brand_name', ae.brandName.trim());
            if (Array.isArray(ae.archivedWorks)) localStorage.setItem(ARCHIVED_WORKS_KEY, JSON.stringify(ae.archivedWorks));
            if (ae.cardHolders && typeof ae.cardHolders === 'object') localStorage.setItem(CARD_HOLDERS_KEY, JSON.stringify(ae.cardHolders));
            if (ae.clientWorkModels && typeof ae.clientWorkModels === 'object') localStorage.setItem(CLIENT_WORK_MODELS_KEY, JSON.stringify(ae.clientWorkModels));
            if (typeof ae.voiceFab === 'boolean') { localStorage.setItem(VOICE_FAB_KEY, ae.voiceFab ? '1' : '0'); applyVoiceFabUI(); }
            if (typeof ae.fixedSalaryEnabled === 'boolean') { localStorage.setItem(FIXED_SALARY_KEY, ae.fixedSalaryEnabled ? '1' : '0'); applyFixedSalaryUI(); }
            if (typeof ae.overtimeHourlyRate === 'number') { localStorage.setItem(OVERTIME_RATE_KEY, String(Math.max(0, Math.round(ae.overtimeHourlyRate)))); }
      if (typeof ae.overtimeCutoffDay === 'number' && ae.overtimeCutoffDay >= 20 && ae.overtimeCutoffDay <= 31) { localStorage.setItem(OVERTIME_CUTOFF_KEY, String(Math.round(ae.overtimeCutoffDay))); }
      if (typeof ae.useSalaryCycle === 'boolean') { localStorage.setItem(FINANCE_CYCLE_KEY, ae.useSalaryCycle ? '1' : '0'); }
      if (ae.overtimeSettled && typeof ae.overtimeSettled === 'object') { localStorage.setItem(OVERTIME_SETTLED_KEY, JSON.stringify(ae.overtimeSettled)); }
      if (typeof ae.defaultCardHolder === 'string') localStorage.setItem(DEFAULT_HOLDER_KEY, ae.defaultCardHolder);
      if (typeof ae.accentColor === 'string' && ae.accentColor) applyAccentColor(ae.accentColor, false);
      if (ae.cardDaily && typeof ae.cardDaily === 'object') localStorage.setItem(CARD_DAILY_KEY, JSON.stringify(ae.cardDaily));
            invalidateAllLsCaches();
            if (typeof v55ApplyExtras === 'function') v55ApplyExtras(ae);
          } catch (e) {}
        } else if (!migrated) {
          const curAe = getAppExtrasObj();
          if ((curAe.salaryCfg && curAe.salaryCfg.amount > 0) || curAe.cardOrder.length > 0 || curAe.safeMode || Object.keys(curAe.voiceLearn).length > 0 || curAe.invCard) {
            queueCloudExtrasSync('appExtras', curAe);
          }
        }
      }

      __remBillLinked = false;
      try { localStorage.setItem(CLOUD_MIGRATED_KEY, '1'); } catch (e) {}
      invalidateAllLsCaches();
    }


    function isSafeModeOn() { try { return localStorage.getItem('cutkif_safe_mode') === '1'; } catch (e) { return false; } }
    function toggleSafeMode() {
      const next = !isSafeModeOn();
      try { localStorage.setItem('cutkif_safe_mode', next ? '1' : '0'); } catch (e) {}
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      const sw = document.getElementById('swSafeMode');
      if (sw) sw.classList.toggle('on', next);
      renderHome();
      showToast(next ? 'حالت موجودی قابل خرج (پس از کسر قفل‌شده‌ها) فعال شد' : 'نمایش موجودی واقعی کل کارت‌ها فعال شد');
    }
    function getLockedBills() { return getActiveSectionArray(LOCKED_KEY); }
    function saveLockedBills(arr) { const full = saveMergedSectionArray(LOCKED_KEY, arr); queueCloudExtrasSync('lockedBills', full); if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane(); }
    // ==================== v51: قسط ماهانه = یک منبع حقیقت (قفل + یادآور + پرداخت) ====================
    // b.paidMonths = { 'YYYY/MM': txId } (پرداخت هر ماه جداگانه؛ پرداخت دیرهنگام به ماه خودش ثبت می‌شود)
    // 'ext:' جلوی txId یعنی تراکنش از جای دیگری (مثلاً پیامک بانک) آمده و با لغو پرداخت حذف نمی‌شود
    function nextMonthKey(ym) {
      const pr = String(ym || '').split('/').map(Number);
      if (!pr[0] || !pr[1]) return ym;
      return pr[1] === 12 ? ((pr[0] + 1) + '/01') : (pr[0] + '/' + pad2(pr[1] + 1));
    }
    function billPaidMonths(b) {
      const m = (b && b.paidMonths && typeof b.paidMonths === 'object') ? Object.assign({}, b.paidMonths) : {};
      if (b && b.paidMonth && !m[b.paidMonth]) m[b.paidMonth] = b.lastPaidTxId || 'legacy';
      return m;
    }
    function isBillPaid(b, ym) { return !!billPaidMonths(b)[ym]; }
    function billDueDateFor(b, ym) {
      const pr = String(ym).split('/').map(Number);
      const day = Math.min(jalaliMonthDays(pr[0], pr[1]), Math.max(1, Number(b.payDay || b.dueDay) || 15));
      return ym + '/' + pad2(day);
    }
    // v59: قسط بخش مستقل است و قفلش اختیاری. totalCount = تعداد کل اقساط (۰ = نامحدود)،
    // paidBefore = اقساطی که قبل از ماه شروع در Jib (بیرون از اپ) پرداخت شده‌اند. startMonth = اولین ماهی که Jib پیگیری می‌کند.
    function addMonthsKey(ym, n) { let k = ym; for (let i = 0; i < n; i++) k = nextMonthKey(k); return k; }
    function billTotalCount(b) { return Math.max(0, parseInt(b && b.totalCount, 10) || 0); }
    function billPaidBefore(b) { return Math.max(0, parseInt(b && b.paidBefore, 10) || 0); }
    // آخرین ماهی که قسط دارد ('' = نامحدود)
    function billEndMonth(b) {
      const total = billTotalCount(b);
      if (!total) return '';
      const start = b.startMonth || monthKeyFromDate(todayJalali());
      const left = total - billPaidBefore(b);
      return left <= 0 ? prevMonthKey(start) : addMonthsKey(start, left - 1);
    }
    function billActiveIn(b, ym) {
      const start = b.startMonth || monthKeyFromDate(todayJalali());
      if (!ym || ym < start) return false;
      const end = billEndMonth(b);
      return !end || ym <= end;
    }
    // تعداد اقساط پرداخت‌شده (قبل از Jib + ماه‌های ثبت‌شده در بازه قسط)
    function billPaidCount(b) {
      const pm = billPaidMonths(b);
      return billPaidBefore(b) + Object.keys(pm).filter(ym => billActiveIn(b, ym)).length;
    }
    function billIsFinished(b) {
      const total = billTotalCount(b);
      return total > 0 && billPaidCount(b) >= total;
    }
    function billProgressText(b) {
      const total = billTotalCount(b);
      if (!total) return '';
      return toFa(Math.min(total, billPaidCount(b))) + ' از ' + toFa(total) + ' قسط پرداخت شده';
    }
    // ماه‌های پرداخت‌نشده‌ای که الان باید پرداخت شوند: ماه قبل (اگر عقب افتاده) + ماه جاری؛ فقط در بازه قسط
    function billUnpaidMonths(b) {
      const curM = monthKeyFromDate(todayJalali());
      const prevM = prevMonthKey(curM);
      const out = [];
      if (billActiveIn(b, prevM) && !isBillPaid(b, prevM)) out.push(prevM);
      if (billActiveIn(b, curM) && !isBillPaid(b, curM)) out.push(curM);
      return out;
    }
    // دوره فعال قفل‌های ماهانه: اگر روز واریز حقوق رسیده (مثلاً ۲۹/۳۰) یا حقوق در ۴ روز پایانی ماه ثبت شده، قفل ماه بعد خودکار فعال می‌شود
    // ==================== v1.5.0: شیت ورودی یکپارچه + دوره مالی بر اساس روز حقوق ====================
    let _jisCallback = null;
    let _jisOpts = null;
    function openJibInputSheet(opts) {
      const o = opts || {};
      _jisOpts = o;
      _jisCallback = typeof o.onConfirm === 'function' ? o.onConfirm : null;
      const tEl = document.getElementById('jisTitle');
      const sEl = document.getElementById('jisSub');
      const i1 = document.getElementById('jisInput1');
      const f2 = document.getElementById('jisField2Wrap');
      const l2 = document.getElementById('jisLabel2');
      const i2 = document.getElementById('jisInput2');
      const btn = document.getElementById('jisConfirmBtn');
      if (!i1) return;
      if (tEl) tEl.textContent = o.title || 'ورود مقدار';
      if (sEl) {
        if (o.subtitle) { sEl.textContent = o.subtitle; sEl.style.display = 'block'; }
        else { sEl.textContent = ''; sEl.style.display = 'none'; }
      }
      i1.type = o.isPin ? 'password' : 'text';
      i1.inputMode = (o.isMoney || o.isNumeric || o.isPin) ? 'numeric' : 'text';
      i1.dir = (o.isMoney || o.isNumeric || o.isPin) ? 'ltr' : 'rtl';
      i1.placeholder = o.placeholder || '';
      i1.value = o.isMoney && o.value ? fmt(parseNum(o.value)) : (o.value != null ? String(o.value) : '');
      i1.oninput = o.isMoney ? function() { formatMoneyInput(this); } : null;
      if (f2 && i2 && l2) {
        if (o.secondField) {
          f2.style.display = 'block';
          l2.textContent = o.secondField.label || '';
          i2.type = 'text';
          i2.inputMode = o.secondField.isMoney ? 'numeric' : 'text';
          i2.dir = o.secondField.isMoney ? 'ltr' : 'rtl';
          i2.placeholder = o.secondField.placeholder || '';
          i2.value = o.secondField.isMoney && o.secondField.value ? fmt(parseNum(o.secondField.value)) : (o.secondField.value != null ? String(o.secondField.value) : '');
          i2.oninput = o.secondField.isMoney ? function() { formatMoneyInput(this); } : null;
        } else {
          f2.style.display = 'none';
          i2.value = '';
        }
      }
      if (btn) btn.textContent = o.confirmText || 'تأیید';
      openSheet('jibInputSheet');
      setTimeout(() => { try { i1.focus(); if (o.selectAll !== false) i1.select(); } catch (e) {} }, 120);
    }
    function closeJibInputSheet(submitted) {
      closeSheet('jibInputSheet');
      if (!submitted) { _jisCallback = null; _jisOpts = null; }
    }
    function submitJibInputSheet(e) {
      if (e) e.preventDefault();
      const i1 = document.getElementById('jisInput1');
      const i2 = document.getElementById('jisInput2');
      const v1 = i1 ? i1.value : '';
      const v2 = i2 ? i2.value : '';
      const cb = _jisCallback;
      closeJibInputSheet(true);
      _jisCallback = null; _jisOpts = null;
      if (typeof cb === 'function') cb(v1, v2);
    }

    const FINANCE_CYCLE_KEY = 'cutkif_finance_cycle_v1';
    function isFinanceCycleBySalaryEnabled() {
      try { return localStorage.getItem(FINANCE_CYCLE_KEY) === '1'; } catch (e) { return false; }
    }
    function setFinanceCycleBySalary(on, silentCloud) {
      try { localStorage.setItem(FINANCE_CYCLE_KEY, on ? '1' : '0'); } catch (e) {}
      if (!silentCloud && typeof queueCloudExtrasSync === 'function') queueCloudExtrasSync('useSalaryCycle', !!on);
      updateFinanceCycleSettingsUI();
      if (typeof renderAll === 'function') renderAll();
    }
    function toggleFinanceCycleMode() {
      const next = !isFinanceCycleBySalaryEnabled();
      setFinanceCycleBySalary(next, false);
      showToast(next ? 'دوره مالی بر اساس روز حقوق فعال شد' : 'دوره مالی به ماه تقویمی (۱ام تا آخر ماه) برگشت');
    }
    function updateFinanceCycleSettingsUI() {
      const sw = document.getElementById('swFinanceCycle');
      const sub = document.getElementById('financeCycleSubLbl');
      const on = isFinanceCycleBySalaryEnabled();
      if (sw) sw.classList.toggle('on', on);
      if (sub) {
        const sc = typeof getSalaryConfig === 'function' ? getSalaryConfig() : null;
        const pd = sc && sc.payDay >= 1 && sc.payDay <= 30 ? Number(sc.payDay) : 30;
        sub.textContent = on
          ? ('فعال: هر دوره از روز ' + toFa(pd) + ' ماه شروع می‌شود')
          : 'تراز کردن بودجه و آمار ماهانه با روز حقوق';
      }
    }
    function getActiveFinanceCycleRange() {
      const today = todayJalali();
      const p = parseJalaliParts(today) || [1405, 1, 1];
      const [jy, jm, jd] = p;
      const mDays = jalaliMonthDays(jy, jm);
      const curM = monthKeyFromDate(today);
      const sc = typeof getSalaryConfig === 'function' ? getSalaryConfig() : null;
      const useSal = isFinanceCycleBySalaryEnabled() && sc && sc.payDay >= 2 && sc.payDay <= 30;
      if (!useSal) {
        return {
          bySalary: false,
          start: jy + '/' + String(jm).padStart(2, '0') + '/01',
          end: jy + '/' + String(jm).padStart(2, '0') + '/' + String(mDays).padStart(2, '0'),
          ym: curM,
          daysPassed: jd,
          daysTotal: mDays,
          label: JALALI_MONTHS[jm - 1] || curM
        };
      }
      const payDay = Number(sc.payDay);
      let start, end, daysPassed, daysTotal, label;
      if (jd >= payDay) {
        const sDay = Math.min(mDays, payDay);
        const ny = jm === 12 ? jy + 1 : jy;
        const nm = jm === 12 ? 1 : jm + 1;
        const nDays = jalaliMonthDays(ny, nm);
        const eDay = Math.max(1, Math.min(nDays, payDay - 1));
        start = jy + '/' + String(jm).padStart(2, '0') + '/' + String(sDay).padStart(2, '0');
        end = ny + '/' + String(nm).padStart(2, '0') + '/' + String(eDay).padStart(2, '0');
        daysPassed = Math.max(1, jd - sDay + 1);
        daysTotal = Math.max(daysPassed, (mDays - sDay + 1) + eDay);
        label = 'دوره ' + (JALALI_MONTHS[nm - 1] || '');
      } else {
        const py = jm === 1 ? jy - 1 : jy;
        const pm = jm === 1 ? 12 : jm - 1;
        const pDays = jalaliMonthDays(py, pm);
        const sDay = Math.min(pDays, payDay);
        const eDay = Math.max(1, Math.min(mDays, payDay - 1));
        start = py + '/' + String(pm).padStart(2, '0') + '/' + String(sDay).padStart(2, '0');
        end = jy + '/' + String(jm).padStart(2, '0') + '/' + String(eDay).padStart(2, '0');
        daysPassed = Math.max(1, (pDays - sDay + 1) + jd);
        daysTotal = Math.max(daysPassed, (pDays - sDay + 1) + eDay);
        label = 'دوره ' + (JALALI_MONTHS[jm - 1] || '');
      }
      return { bySalary: true, start: start, end: end, ym: curM, daysPassed: daysPassed, daysTotal: daysTotal, label: label };
    }
    function isDateInActiveFinanceCycle(dateStr) {
      if (!dateStr) return false;
      const rng = getActiveFinanceCycleRange();
      const d = String(dateStr).slice(0, 10);
      return d >= rng.start && d <= rng.end;
    }

    function getActiveLockMonth() {
      const today = todayJalali();
      const curM = monthKeyFromDate(today);
      const p = parseJalaliParts(today);
      if (!p) return curM;
      const [jy, jm, jd] = p;
      const mDays = jalaliMonthDays(jy, jm);
      const sc = typeof getSalaryConfig === 'function' ? getSalaryConfig() : null;
      const payDay = sc && sc.payDay >= 25 && sc.payDay <= 30 ? Number(sc.payDay) : 0;
      if (payDay > 0 && jd >= Math.min(mDays, payDay)) return nextMonthKey(curM);
      // اگر در ۴ روز آخر ماه تراکنش «حقوق ماهانه» ثبت شده باشد، قفل ماه بعد خودکار روشن می‌شود
      if (jd >= mDays - 3 && state && Array.isArray(state.transactions)) {
        const salLoggedLate = state.transactions.some(t => {
          if (t.type !== 'درآمد' || t.category !== 'حقوق ماهانه') return false;
          if (monthKeyFromDate(t.date) !== curM) return false;
          const tp = parseJalaliParts(t.date);
          return tp && tp[2] >= mDays - 3;
        });
        if (salLoggedLate) return nextMonthKey(curM);
      }
      return curM;
    }
    // وضعیت سررسید بعدی: { ym, dueDate, daysLeft (منفی = عقب‌افتاده), paid, overdueMonths, finished }
    function billDueInfo(b) {
      const curM = monthKeyFromDate(todayJalali());
      const unpaid = billUnpaidMonths(b);
      if (unpaid.length) {
        const ym = unpaid[0];
        const dueDate = billDueDateFor(b, ym);
        return { ym: ym, dueDate: dueDate, daysLeft: daysUntilJalali(dueDate), paid: false, notStarted: false, overdueMonths: unpaid.length, finished: false };
      }
      const isFutureStart = !!(b.startMonth && b.startMonth > curM);
      let ym = isFutureStart ? b.startMonth : nextMonthKey(curM);
      let earlyPaid = false;
      let guard = 0;
      while (ym && isBillPaid(b, ym) && billActiveIn(b, ym) && guard++ < 60) {
        earlyPaid = true;
        ym = nextMonthKey(ym);
      }
      if (billIsFinished(b) || !billActiveIn(b, ym)) {
        return { ym: '', dueDate: '', daysLeft: 9999, paid: true, notStarted: false, overdueMonths: 0, finished: true };
      }
      const dueDate = billDueDateFor(b, ym);
      return { ym: ym, dueDate: dueDate, daysLeft: daysUntilJalali(dueDate), paid: !isFutureStart || earlyPaid, notStarted: isFutureStart && !earlyPaid, overdueMonths: 0, finished: false };
    }
    function billDueTag(info) {
      if (info.finished) return 'همه اقساط پرداخت شد';
      if (info.notStarted || info.paid) {
        const dTxt = info.daysLeft > 0 ? (' (' + toFa(info.daysLeft) + ' روز دیگر)') : '';
        return 'قسط بعدی: ' + toFa(info.dueDate) + dTxt;
      }
      if (info.daysLeft < 0) return toFa(Math.abs(info.daysLeft)) + ' روز عقب افتاده (' + (JALALI_MONTHS[Number(info.ym.split('/')[1]) - 1] || '') + ')' + (info.overdueMonths > 1 ? '، ' + toFa(info.overdueMonths) + ' قسط' : '');
      if (info.daysLeft === 0) return 'سررسید امروز';
      return toFa(info.daysLeft) + ' روز تا ' + toFa(info.dueDate);
    }
    function billPaidPartialForMonth(b, ym) {
      if (!b || !ym) return 0;
      if (isBillPaid(b, ym)) return Number(b.amount) || 0;
      const pMap = b.partialPaid && typeof b.partialPaid === 'object' ? b.partialPaid : {};
      return Math.max(0, Math.min(Number(b.amount) || 0, Number(pMap[ym]) || 0));
    }
    function billRemainingForMonth(b, ym) {
      const full = Number(b && b.amount) || 0;
      return Math.max(0, full - billPaidPartialForMonth(b, ym));
    }
    function billLockedAmount(b) {
      if (b.locked === false || !isCardActiveName(b.card) || billIsFinished(b)) return 0;
      const curM = monthKeyFromDate(todayJalali());
      const unpaid = billUnpaidMonths(b).slice();
      const activeLockM = getActiveLockMonth();
      const nextM = nextMonthKey(curM);
      if ((activeLockM === nextM || b.earlyLockMonth === nextM) && billActiveIn(b, nextM) && !isBillPaid(b, nextM) && !unpaid.includes(nextM)) {
        unpaid.push(nextM);
      }
      if (!unpaid.length) return 0;
      return unpaid.reduce((s, ym) => s + billRemainingForMonth(b, ym), 0);
    }
    function getActiveLockedBills() {
      return getLockedBills().filter(b => billLockedAmount(b) > 0);
    }
    // یادآورهای مستقلی که در واقع همان قسط ماهانه‌اند (مبلغ و کارت یکی، روز یکی یا اسم شبیه) → به قسط وصل می‌شوند تا دوبار شمرده/پرداخت نشوند
    let __remBillLinked = false;
    function linkDuplicateBillReminders() {
      if (__remBillLinked) return;
      const bills = getLockedBills();
      const rems = getReminders();
      if (!bills.length || !rems.length) return;
      __remBillLinked = true;
      const words = t => normFa(t || '').split(/\s+/).filter(w => w.length >= 3 && !/^(قسط|وام|بانک|ماهانه)$/.test(w));
      let changed = false;
      rems.forEach(r => {
        if (r.done || r.linkedBillId || r.linkedWorkId || !(Number(r.amount) > 0)) return;
        const rDay = (parseJalaliParts(r.dueDate) || [])[2];
        const hit = bills.find(b => Number(b.amount) === Number(r.amount) && (!r.card || !b.card || r.card === b.card) &&
          (Number(b.payDay || b.dueDay || 15) === rDay || words(r.title).some(w => words(b.title).includes(w))));
        if (hit) { r.linkedBillId = hit.id; r.locked = false; r.autoMerged = true; changed = true; }
      });
      if (changed) saveReminders(rems);
    }
    function getLockedReminders() {
      return getReminders().filter(r => !r.done && !r.linkedBillId && !!r.locked && (Number(r.amount) || 0) > 0 && r.card);
    }
    // کارت معتبر برای کسر هزینه: اگر کارت داده‌شده بایگانی/حذف شده، اولین کارت فعال
    function resolveActiveCardName(name) {
      const active = (state.accounts || []).filter(a => !a.archived);
      if (name && active.some(a => a.name === name)) return name;
      return (getOrderedCards(active)[0] || {}).name || '';
    }
    function isCardActiveName(cardName) {
      const a = (state.accounts || []).find(x => x.name === cardName);
      return !a || !a.archived;
    }
    // ==================== v59: قفل‌ها (جدا از اقساط) ====================
    // قفل دلخواه: مبلغی که کاربر روی کارت رزرو می‌کند (بدون تاریخ و بدون تکرار ماهانه)
    const CUSTOM_LOCKS_KEY = 'cutkif_custom_locks_v1';
    function getCustomLocks() { return getActiveSectionArray(CUSTOM_LOCKS_KEY); }
    function saveCustomLocks(arr) {
      saveMergedSectionArray(CUSTOM_LOCKS_KEY, arr);
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
    }
    function getCustomLocksForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getCustomLocks().filter(l => l.card === cardName).reduce((s, l) => s + (Number(l.amount) || 0), 0);
    }

    // ==================== v1.0.9: اضافه‌کاری و ساعت کاری + سوایپ بین تب‌های اصلی ====================
    const FIXED_SALARY_KEY = 'cutkif_fixed_salary_v1';
    function isFixedSalaryEnabled() {
      try { return localStorage.getItem(FIXED_SALARY_KEY) !== '0'; } catch (e) { return true; }
    }
    function syncQuickGridCols() {
      const grid = document.querySelector('#quickSheet .quick-grid');
      if (!grid) return;
      const tiles = Array.from(grid.querySelectorAll('.quick-tile'));
      const visible = tiles.filter(el => {
        try { return getComputedStyle(el).display !== 'none'; } catch (e) { return true; }
      });
      grid.classList.toggle('cols-3', visible.length === 3);
    }
    function applyFixedSalaryUI() {
      const on = isFixedSalaryEnabled();
      if (document.body) document.body.classList.toggle('hide-fixed-salary', !on);
      const sw = document.getElementById('swFixedSalary');
      if (sw) sw.classList.toggle('on', on);
      const wrap = document.getElementById('fixedSalaryFieldsWrap');
      if (wrap) wrap.style.display = on ? '' : 'none';
      syncQuickGridCols();
      if (typeof renderOvertimeSummaryCard === 'function') renderOvertimeSummaryCard();
      if (typeof renderWalletReportPane === 'function' && activeView === 'wallet') renderWalletReportPane();
    }
    function toggleFixedSalaryMode() {
      const next = !isFixedSalaryEnabled();
      try { localStorage.setItem(FIXED_SALARY_KEY, next ? '1' : '0'); } catch (e) {}
      applyFixedSalaryUI();
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      showToast(next ? 'بخش حقوق ثابت و اضافه‌کاری فعال شد' : 'بخش حقوق ثابت و اضافه‌کاری مخفی شد');
    }

    // ==================== پارسر دقیق ساعت و استخراج تمیز توضیحات اضافه‌کاری (v1.0.10) ====================
    function _normOvertimeNumText(raw) {
      let s = toEn(normFa(String(raw || '')))
        .replace(/\u200c/g, ' ')
        .replace(/٫/g, '.')
        .replace(/[،,٬]/g, ' ')
        .replace(/(?<![آ-ی])(یک|یه|دو|سه|چهار|چار|پنج|شش|شیش|هفت|هشت|نه|ده|یازده|دوازده|نیم|ربع)(ساعت|دقیقه|دقه|دیقه)/g, '$1 $2')
        .replace(/(\d+(?:\.\d+)?)(ساعت|دقیقه|دقه|دیقه)/g, '$1 $2')
        .replace(/(?<![آ-ی])دقه(?![آ-ی])/g, 'دقیقه')
        .replace(/(?<![آ-ی])دیقه(?![آ-ی])/g, 'دقیقه')
        .replace(/(?<![آ-ی])ساعته(?![آ-ی])/g, 'ساعت')
        .replace(/(?<![آ-ی])یه(?![آ-ی])/g, 'یک')
        .replace(/(?<![آ-ی])شیش(?![آ-ی])/g, 'شش')
        .replace(/(?<![آ-ی])چار(?![آ-ی])/g, 'چهار')
        .replace(/(?<![آ-ی])پونزده(?![آ-ی])/g, 'پانزده')
        .replace(/(?<![آ-ی])چهل\s*و\s*پنج(?![آ-ی])/g, '45')
        .replace(/(?<![آ-ی])سی\s*و\s*پنج(?![آ-ی])/g, '35')
        .replace(/(?<![آ-ی])بیست\s*و\s*پنج(?![آ-ی])/g, '25')
        .replace(/(?<![آ-ی])بیست\s*و\s*چهار(?![آ-ی])/g, '24')
        .replace(/(?<![آ-ی])بیست\s*و\s*سه(?![آ-ی])/g, '23')
        .replace(/(?<![آ-ی])بیست\s*و\s*دو(?![آ-ی])/g, '22')
        .replace(/(?<![آ-ی])بیست\s*و\s*یک(?![آ-ی])/g, '21');
      const wMap = {
        'صفر': '0', 'یک': '1', 'دو': '2', 'سه': '3', 'چهار': '4', 'پنج': '5', 'شش': '6', 'هفت': '7', 'هشت': '8', 'نه': '9',
        'ده': '10', 'یازده': '11', 'دوازده': '12', 'سیزده': '13', 'چهارده': '14', 'پانزده': '15', 'شانزده': '16', 'هفده': '17',
        'هجده': '18', 'نوزده': '19', 'بیست': '20', 'سی': '30', 'چهل': '40', 'پنجاه': '50', 'شصت': '60', 'هفتاد': '70', 'هشتاد': '80', 'نود': '90', 'صد': '100', 'صد و بیست': '120'
      };
      Object.keys(wMap).sort((a, b) => b.length - a.length).forEach(k => {
        s = s.replace(new RegExp('(?<![آ-ی])' + k + '(?![آ-ی])', 'g'), wMap[k]);
      });
      return s.replace(/\s+/g, ' ').trim();
    }

    function _parseClockPoint(hStr, mStr, fracStr) {
      let h = parseInt(hStr, 10) || 0;
      let m = parseInt(mStr || '0', 10) || 0;
      if (fracStr) {
        if (/سه\s*ربع/.test(fracStr)) m += 45;
        else if (/نیم/.test(fracStr)) m += 30;
        else if (/ربع/.test(fracStr)) m += 15;
      }
      return h + (m / 60);
    }

    function parsePersianOvertimeDuration(rawText) {
      const s = _normOvertimeNumText(rawText);
      let hours = 0;
      let timeRange = '';

      // 1) بازه زمانی مثل: «از ساعت ۱۴ تا ۱۷:۳۰» یا «از ۲ تا ۵ و نیم» یا «از ۹ و ربع تا ۱۱ و نیم»
      const rangeRe = /از\s*(?:ساعت\s*)?(\d{1,2})(?:[:.](\d{1,2}))?(?:\s*و\s*(سه\s*ربع|نیم|(?:1\s*)?ربع))?\s*(?:تا|الی)\s*(?:ساعت\s*)?(\d{1,2})(?:[:.](\d{1,2}))?(?:\s*و\s*(سه\s*ربع|نیم|(?:1\s*)?ربع))?/;
      const rm = s.match(rangeRe);
      if (rm) {
        let t1 = _parseClockPoint(rm[1], rm[2], rm[3]);
        let t2 = _parseClockPoint(rm[4], rm[5], rm[6]);
        if (t2 < t1 && t2 <= 12) t2 += 12;
        if (t2 > t1 && (t2 - t1) <= 24) {
          hours = Math.round((t2 - t1) * 100) / 100;
          const fmtPt = (t) => {
            const hh = Math.floor(t);
            const mm = Math.round((t - hh) * 60);
            return hh + (mm ? ':' + String(mm).padStart(2, '0') : '');
          };
          timeRange = fmtPt(t1) + ' تا ' + fmtPt(t2);
          return { hours, timeRange };
        }
      }

      // 2) ترکیبات محاوره‌ای ساعت و کسر/دقیقه
      let m;
      if ((m = s.match(/(\d+(?:\.\d+)?)\s*ساعت\s*و\s*(?:نیم|30\s*دقیقه)/))) {
        hours = parseFloat(m[1]) + 0.5;
      } else if ((m = s.match(/(\d+(?:\.\d+)?)\s*و\s*نیم\s*ساعت/))) {
        hours = parseFloat(m[1]) + 0.5;
      } else if ((m = s.match(/(\d+(?:\.\d+)?)\s*ساعت\s*و\s*(?:سه\s*ربع|3\s*ربع|45\s*دقیقه)/))) {
        hours = parseFloat(m[1]) + 0.75;
      } else if ((m = s.match(/(\d+(?:\.\d+)?)\s*ساعت\s*و\s*(?:(?:1\s*)?ربع|15\s*دقیقه)/))) {
        hours = parseFloat(m[1]) + 0.25;
      } else if ((m = s.match(/(\d+(?:\.\d+)?)\s*ساعت\s*و\s*(\d{1,2})\s*دقیقه/))) {
        hours = parseFloat(m[1]) + (parseInt(m[2], 10) / 60);
      } else if (/(?<![آ-ی\d])ساعت\s*و\s*نیم(?![آ-ی])/.test(s)) {
        hours = 1.5;
      } else if (/(?<![آ-ی\d])ساعت\s*و\s*(?:سه\s*ربع|3\s*ربع)(?![آ-ی])/.test(s)) {
        hours = 1.75;
      } else if (/(?<![آ-ی\d])ساعت\s*و\s*(?:1\s*)?ربع(?![آ-ی])/.test(s)) {
        hours = 1.25;
      } else if ((m = s.match(/(?<![آ-ی\d])ساعت\s*و\s*(\d{1,2})\s*دقیقه/))) {
        hours = 1 + (parseInt(m[1], 10) / 60);
      } else if ((m = s.match(/(\d+(?:\.\d+)?)\s*ساعت/))) {
        hours = parseFloat(m[1]);
      } else if (/(?<![آ-ی])(?:سه|3)\s*ربع(?:\s*ساعت)?(?![آ-ی])/.test(s)) {
        hours = 0.75;
      } else if (/(?<![آ-ی])نیم\s*ساعت(?![آ-ی])/.test(s)) {
        hours = 0.5;
      } else if (/(?<![آ-ی])(?:1\s*)?ربع(?:\s*ساعت)?(?![آ-ی])/.test(s)) {
        hours = 0.25;
      } else if ((m = s.match(/(\d{1,3})\s*دقیقه/))) {
        hours = parseInt(m[1], 10) / 60;
      }
      hours = Math.round(hours * 100) / 100;
      return { hours, timeRange };
    }

    function extractOvertimeTitle(rawText) {
      let t = normFa(String(rawText || '')).replace(/\u200c/g, ' ').replace(/[،,؛;:«»"]/g, ' ');
      t = toEn(t);
      const numW = '(?:\\d+(?:[\\.٫]\\d+)?|یک|یه|دو|سه|چهار|چار|پنج|شش|شیش|هفت|هشت|نه|ده|یازده|دوازده|سیزده|چهارده|پانزده|پونزده|شانزده|هفده|هجده|نوزده|بیست(?:\\s+و\\s+(?:یک|دو|سه|چهار|پنج))?|سی(?:\\s+و\\s+پنج)?|چهل(?:\\s+و\\s+پنج)?|پنجاه|شصت|هفتاد|هشتاد|نود|صد(?:\\s+و\\s+بیست)?)';

      // 1) حذف بازه زمانی و عبارت‌های مدت زمان
      t = t
        .replace(new RegExp('(?<![آ-ی])از\\s+(?:ساعت\\s+)?' + numW + '(?:[:.]\\d{1,2})?(?:\\s+و\\s+(?:سه\\s+ربع|نیم|(?:یک|یه)\\s+ربع|ربع))?\\s+(?:تا|الی)\\s+(?:ساعت\\s+)?' + numW + '(?:[:.]\\d{1,2})?(?:\\s+و\\s+(?:سه\\s+ربع|نیم|(?:یک|یه)\\s+ربع|ربع))?(?![آ-ی])', 'g'), ' ')
        .replace(new RegExp('(?<![آ-ی])(?:به\\s+مدت\\s+)?' + numW + '\\s*ساعته?\\s+و\\s+(?:نیم|سه\\s+ربع|(?:یک|یه)\\s+ربع|ربع|' + numW + '\\s*(?:دقیقه|دقه|دیقه))(?![آ-ی])', 'g'), ' ')
        .replace(new RegExp('(?<![آ-ی])(?:به\\s+مدت\\s+)?' + numW + '\\s+و\\s+نیم\\s+ساعته?(?![آ-ی])', 'g'), ' ')
        .replace(new RegExp('(?<![آ-ی])(?:به\\s+مدت\\s+)?' + numW + '\\s*ساعته?(?![آ-ی])', 'g'), ' ')
        .replace(new RegExp('(?<![آ-ی])ساعته?\\s+و\\s+(?:نیم|سه\\s+ربع|(?:یک|یه)\\s+ربع|ربع|' + numW + '\\s*(?:دقیقه|دقه|دیقه))(?![آ-ی])', 'g'), ' ')
        .replace(/(?<![آ-ی])(?:نیم\s+ساعته?|سه\s+ربع(?:\s+ساعت)?|(?:یک|یه)\s+ربع(?:\s+ساعت)?|ربع\s+ساعت)(?![آ-ی])/g, ' ')
        .replace(new RegExp('(?<![آ-ی])' + numW + '\\s*(?:دقیقه|دقه|دیقه)(?![آ-ی])', 'g'), ' ');

      // 2) حذف تاریخ و زمان‌های روز
      t = t
        .replace(/\b1[34]\d{2}[\/\-]\d{1,2}[\/\-]\d{1,2}\b/g, ' ')
        .replace(/(?<![آ-ی])(?:امروز|دیروز|پریروز|دیشب|امشب|فردا|این\s+ماه|ماه\s+پیش|ماه\s+گذشته|صبح|ظهر|بعدازظهر|بعد\s+از\s+ظهر|عصر|شب|شنبه|یکشنبه|دوشنبه|سه\s+شنبه|چهارشنبه|پنج\s+شنبه|جمعه)(?![آ-ی])/g, ' ');

      // 3) حذف عبارت‌های دستوری و کلمات اضافی با مرز کلمه دقیق فارسی (بدون دست زدن به «با» داخل عباراتی مثل تماس با مشتری)
      const stopPhrases = [
        'اضافه\\s+کاری', 'اضافه\\s+کار', 'ساعت\\s+کاری', 'ساعت\\s+کار',
        'برام\\s+ثبت\\s+کن', 'ثبت\\s+بشه', 'ثبت\\s+کن', 'برام\\s+بنویس', 'یادداشت\\s+کن', 'اضافه\\s+کن',
        'وارد\\s+کن', 'محاسبه\\s+کن', 'حساب\\s+کن', 'انجام\\s+دادم', 'کار\\s+کردم', 'کار\\s+داشتم',
        'برای\\s+من', 'به\\s+مدت', 'به\\s+عنوان', 'در\\s+مورد', 'مربوط\\s+به', 'توضیحاتش', 'توضیحات', 'توضیح',
        'برام', 'بنویس', 'داشتم', 'کردم', 'بودم', 'ثبت', 'بزن', 'بذار', 'بزار', 'بکن', 'کن', 'بشه',
        'بابت', 'واسه', 'برای', 'روی', 'توی', 'رو', 'را', 'هم', 'که', 'لطفا', 'لطفاً', 'ممنون'
      ];
      t = t.replace(new RegExp('(?<![آ-ی])(?:' + stopPhrases.join('|') + ')(?![آ-ی])', 'g'), ' ');

      // 4) پاک‌سازی «و» یا خط‌تیره سرگردان فقط در مرز کلمه در ابتدا و انتها (بدون آسیب به حروف پایانی مثل «ویدیو»)
      t = t.replace(/\s+/g, ' ').trim();
      t = t.replace(/^(?:و\s+|[-–—.:]+\s*)+/g, '').replace(/(?:\s+و|\s*[-–—.:]+)+$/g, '').trim();
      t = t.replace(/^(?:یه|یک|با|از|در|تو)\s+/g, '').trim();
      if (!t || t.length < 2) return 'اضافه‌کاری';
      return t;
    }

    const OVERTIME_RATE_KEY = 'cutkif_overtime_rate_v1';
    function getOvertimeHourlyRate() {
      try { return Math.max(0, Math.round(Number(localStorage.getItem(OVERTIME_RATE_KEY)) || 0)); } catch (e) { return 0; }
    }
    function setOvertimeHourlyRate(val, silent) {
      const n = Math.max(0, Math.round(Number(val) || 0));
      try {
        if (n > 0) localStorage.setItem(OVERTIME_RATE_KEY, String(n));
        else localStorage.removeItem(OVERTIME_RATE_KEY);
      } catch (e) {}
      if (!silent) {
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
        if (typeof renderOvertimeSummaryCard === 'function') renderOvertimeSummaryCard();
        if (typeof renderOvertimeSheet === 'function' && document.getElementById('overtimeSheet')?.classList.contains('open')) renderOvertimeSheet();
        if (typeof renderWalletReportPane === 'function' && activeView === 'wallet') renderWalletReportPane();
      }
    }
    function promptOvertimeHourlyRate() {
      const cur = getOvertimeHourlyRate();
      openJibInputSheet({
        title: 'نرخ ساعتی اضافه‌کاری',
        subtitle: 'مبلغ هر ساعت اضافه‌کاری به تومان (خالی = بدون محاسبه مبلغ):',
        value: cur > 0 ? String(cur) : '',
        placeholder: 'مثلاً 300,000',
        isMoney: true,
        onConfirm: function(ans) {
          const n = parseNum(ans);
          setOvertimeHourlyRate(n, false);
          if (typeof populateGeneralSettingsUI === 'function') populateGeneralSettingsUI();
          showToast(n > 0 ? ('نرخ ساعتی اضافه‌کاری روی ' + fmt(n) + ' ت تنظیم شد') : 'نرخ ساعتی اضافه‌کاری پاک شد');
        }
      });
    }
    const OVERTIME_KEY = 'cutkif_overtime_v1';
    function getOvertimeLogs() { return getActiveSectionArray(OVERTIME_KEY); }
    function saveOvertimeLogs(arr) {
      saveMergedSectionArray(OVERTIME_KEY, arr);
      queueCloudExtrasSync('appExtras', getAppExtrasObj());
      if (typeof renderOvertimeSummaryCard === 'function') renderOvertimeSummaryCard();
      if (typeof renderOvertimeSheet === 'function' && document.getElementById('overtimeSheet')?.classList.contains('open')) renderOvertimeSheet();
      if (typeof renderWalletReportPane === 'function' && activeView === 'wallet') renderWalletReportPane();
    }
    function formatHoursFa(h) {
      const n = Math.round((Number(h) || 0) * 100) / 100;
      const str = Number.isInteger(n) ? String(n) : String(n).replace('.', '٫');
      return toFa(str) + ' ساعت';
    }
    const OVERTIME_CUTOFF_KEY = 'cutkif_overtime_cutoff_v1';
    const OVERTIME_SETTLED_KEY = 'cutkif_overtime_settled_v1';
    function getOvertimeCutoffDay() {
      try {
        const v = parseInt(localStorage.getItem(OVERTIME_CUTOFF_KEY) || '', 10);
        if (v >= 20 && v <= 31) return v;
      } catch (e) {}
      return 29; // پیش‌فرض: از روز ۲۹ هر ماه به بعد به دوره حقوقی ماه بعد می‌رود
    }
    function setOvertimeCutoffDay(day, silent) {
      const n = Math.min(31, Math.max(20, parseInt(day, 10) || 29));
      try { localStorage.setItem(OVERTIME_CUTOFF_KEY, String(n)); } catch (e) {}
      if (!silent) {
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
        renderOvertimeSummaryCard();
        if (document.getElementById('overtimeSheet')?.classList.contains('open')) renderOvertimeSheet();
      }
    }
    function promptOvertimeCutoffDay() {
      const cur = getOvertimeCutoffDay();
      openJibInputSheet({
        title: 'روز برش دوره اضافه‌کاری',
        subtitle: 'از چندم هر ماه اضافه‌کاری برای حقوق ماه بعد حساب شود؟ (مثلاً ۲۹ یا ۳۰؛ عدد ۳۱ = بدون جابه‌جایی)',
        value: String(cur),
        placeholder: '29',
        isNumeric: true,
        onConfirm: function(ans) {
          const n = Math.min(31, Math.max(20, parseInt(toEn(normFa(ans)), 10) || 29));
          setOvertimeCutoffDay(n, false);
          showToast(n >= 31 ? 'برش دوره اضافه‌کاری روی پایان ماه تقویمی تنظیم شد' : ('اضافه‌کاری از روز ' + toFa(n) + ' هر ماه به دوره ماه بعد می‌رود'));
        }
      });
    }
    function getOvertimeSettledMap() {
      try { const m = JSON.parse(localStorage.getItem(OVERTIME_SETTLED_KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; }
    }
    function saveOvertimeSettledMap(m, silent) {
      try { localStorage.setItem(OVERTIME_SETTLED_KEY, JSON.stringify(m || {})); } catch (e) {}
      if (!silent) {
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
        renderOvertimeSummaryCard();
        if (document.getElementById('overtimeSheet')?.classList.contains('open')) renderOvertimeSheet();
      }
    }
    function isOvertimeMonthSettled(ym) {
      const m = getOvertimeSettledMap();
      return !!(ym && m[ym]);
    }
    function getOvertimeBillingMonthForDate(dateStr) {
      const d = normalizeDateStr(dateStr, true) || todayJalali();
      const ym = monthKeyFromDate(d);
      const p = parseJalaliParts(d);
      const cut = getOvertimeCutoffDay();
      if (p && cut < 31 && p[2] >= cut) return nextMonthKey(ym);
      return ym;
    }
    function getOvertimeItemBillingMonth(it) {
      if (it && it.billingMonth && /^1[34]\d{2}\/\d{2}$/.test(String(it.billingMonth))) return String(it.billingMonth);
      return getOvertimeBillingMonthForDate(it && it.date);
    }
    function getCurrentOvertimeBillingMonth() {
      return getOvertimeBillingMonthForDate(todayJalali());
    }
    function settleOvertimeMonth(ym, mode, amount) {
      if (!ym) return;
      const m = getOvertimeSettledMap();
      m[ym] = { mode: mode || 'with_salary', amount: Math.max(0, Math.round(Number(amount) || 0)), settledAt: todayJalali() };
      saveOvertimeSettledMap(m, false);
      const lbl = typeof formatMonthLabel === 'function' ? formatMonthLabel(ym) : ym;
      showToast('اضافه‌کاری دوره ' + lbl + ' تسویه و آرشیو شد');
    }
    function unsettleOvertimeMonth(ym) {
      if (!ym) return;
      const m = getOvertimeSettledMap();
      delete m[ym];
      saveOvertimeSettledMap(m, false);
      const lbl = typeof formatMonthLabel === 'function' ? formatMonthLabel(ym) : ym;
      showToast('تسویه اضافه‌کاری دوره ' + lbl + ' لغو شد');
    }
    function promptSettleOvertimeSeparate(ym) {
      const st = getOvertimeMonthStats(ym);
      openJibInputSheet({
        title: 'تسویه جداگانه اضافه‌کاری ' + formatMonthLabel(ym),
        subtitle: 'مبلغ واریزی به تومان (اگر خالی بگذاری فقط به عنوان تسویه‌شده ثبت می‌شود):',
        value: st.payout > 0 ? String(st.payout) : '',
        placeholder: 'مبلغ به تومان',
        isMoney: true,
        onConfirm: function(raw) {
          const amt = parseNum(raw);
          settleOvertimeMonth(ym, 'separate', amt);
        }
      });
    }
    function getOvertimeMonthStats(ym) {
      const targetYm = ym || getCurrentOvertimeBillingMonth();
      const items = getOvertimeLogs().filter(x => getOvertimeItemBillingMonth(x) === targetYm);
      const hours = items.reduce((s, x) => s + (Number(x.hours) || 0), 0);
      const h = Math.round(hours * 100) / 100;
      const rate = getOvertimeHourlyRate();
      const settledInfo = getOvertimeSettledMap()[targetYm] || null;
      return { ym: targetYm, items, count: items.length, hours: h, rate, payout: rate > 0 ? Math.round(h * rate) : 0, settled: !!settledInfo, settledInfo };
    }
    function _renderOvertimeRowHtml(it) {
      const idJs = escJsAttr(it.id);
      const meta = toFa(it.date || '') + (it.timeRange ? (' · ' + toFa(it.timeRange)) : '');
      return '<div class="row-card fintech-item">' +
        '<div class="fintech-item-top" style="align-items:center;">' +
          '<div class="fintech-item-body tappable-body" onclick="editOvertimeFromAny(\'' + idJs + '\')" role="button" tabindex="0">' +
            '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(it.title || 'اضافه‌کاری') + '</span></div>' +
            '<div class="fintech-item-sub">' + meta + '</div>' +
          '</div>' +
          '<div class="task-row-end">' +
            '<span class="goal-pct-pill ot-hrs-pill">' + formatHoursFa(it.hours) + '</span>' +
            '<div class="row-more-wrap">' +
              '<button type="button" class="row-more-btn" aria-label="گزینه‌های اضافه‌کاری" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
              '<div class="row-more-menu">' +
                '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); editOvertimeFromAny(\'' + idJs + '\')">ویرایش</button>' +
                '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteOvertimeLog(\'' + idJs + '\')">حذف</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    function renderOvertimeSummaryCard() {
      const box = document.getElementById('overtimeSummaryCard');
      const cntEl = document.getElementById('planCnt_overtime');
      if (!box) return;
      if (!isFixedSalaryEnabled()) {
        box.innerHTML = '';
        if (cntEl) cntEl.textContent = '';
        return;
      }
      const curCycle = getCurrentOvertimeBillingMonth();
      const st = getOvertimeMonthStats(curCycle);
      const mLbl = typeof formatMonthLabel === 'function' ? formatMonthLabel(curCycle) : curCycle;
      if (cntEl) cntEl.textContent = (!st.settled && st.hours > 0) ? formatHoursFa(st.hours) : '';
      if (st.settled) {
        box.innerHTML =
          '<div class="card empty-state" style="padding:14px;">اضافه‌کاری دوره ' + escapeHtml(mLbl) + ' تسویه و آرشیو شده (' + formatHoursFa(st.hours) + '). ' +
          '<button type="button" class="ot-inline-link" onclick="openOvertimeSheet(null, false)">آرشیو ماه‌ها ‹</button></div>';
        return;
      }
      if (!st.items.length) {
        box.innerHTML =
          '<div class="card empty-state" style="padding:14px;">در دوره ' + escapeHtml(mLbl) + ' اضافه‌کاری باز نداری. ' +
          '<button type="button" class="ot-inline-link" onclick="openOvertimeSheet(null, false)">آرشیو ماه‌ها ‹</button></div>';
        return;
      }
      const sorted = st.items.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      box.innerHTML =
        '<div class="tx-group-box">' +
          sorted.map(_renderOvertimeRowHtml).join('') +
          '<div class="ot-plan-foot">' +
            '<span>دوره ' + escapeHtml(mLbl) + ': <strong style="color:#60a5fa;">' + formatHoursFa(st.hours) + '</strong>' + (st.payout > 0 ? (' · <strong style="color:var(--success);">' + maskAmt(fmt(st.payout)) + ' ت</strong>') : (' (' + toFa(st.count) + ' مورد)')) + '</span>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<button type="button" class="ot-inline-link" style="color:var(--success);" onclick="settleOvertimeMonth(\'' + escJsAttr(curCycle) + '\', \'with_salary\', 0)">تسویه با حقوق</button>' +
              '<button type="button" class="ot-inline-link" onclick="openOvertimeSheet(null, false)">آرشیو ‹</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    let _otViewYm = '';
    function toggleOvertimeForm(forceOpen) {
      const wrap = document.getElementById('otFormWrap');
      const btn = document.getElementById('otToggleFormBtn');
      if (!wrap) return;
      const willOpen = typeof forceOpen === 'boolean' ? forceOpen : (wrap.style.display === 'none');
      wrap.style.display = willOpen ? '' : 'none';
      if (btn) btn.style.display = willOpen ? 'none' : '';
      if (willOpen) {
        const dInp = document.getElementById('otDate');
        if (dInp && !dInp.value) dInp.value = todayJalali();
        syncOvertimeChipActive();
      }
    }
    function pickOvertimeHours(val) {
      const hi = document.getElementById('otHours');
      if (hi) hi.value = String(val);
      syncOvertimeChipActive();
    }
    function syncOvertimeChipActive() {
      const raw = toEn(document.getElementById('otHours')?.value || '').trim();
      const num = parseFloat(raw);
      document.querySelectorAll('#otQuickChips .ot-chip').forEach(btn => {
        const h = parseFloat(btn.getAttribute('data-h'));
        btn.classList.toggle('active', !isNaN(num) && Math.abs(num - h) < 0.01);
      });
    }
    function cancelOvertimeEdit() {
      const eid = document.getElementById('otEditId');
      if (eid) eid.value = '';
      if (document.getElementById('otTitle')) document.getElementById('otTitle').value = '';
      if (document.getElementById('otHours')) document.getElementById('otHours').value = '';
      if (document.getElementById('otDate')) document.getElementById('otDate').value = todayJalali();
      if (document.getElementById('otFormTitle')) document.getElementById('otFormTitle').textContent = 'ثبت اضافه‌کاری جدید';
      if (document.getElementById('otSubmitBtn')) document.getElementById('otSubmitBtn').textContent = 'ثبت اضافه‌کاری';
      if (document.getElementById('otCancelEditBtn')) document.getElementById('otCancelEditBtn').style.display = 'none';
      syncOvertimeChipActive();
      toggleOvertimeForm(false);
    }
    function editOvertimeFromAny(id) {
      const it = getOvertimeLogs().find(x => x.id === id);
      if (!it) return;
      const sheetOpen = document.getElementById('overtimeSheet')?.classList.contains('open');
      if (!sheetOpen) {
        _otViewYm = monthKeyFromDate(it.date || todayJalali());
        renderOvertimeSheet();
        openSheet('overtimeSheet');
      }
      editOvertimeLog(id);
    }
    function populateOtBillingMonthSelect(selectedYm) {
      const sel = document.getElementById('otBillingMonth');
      if (!sel) return;
      const base = getCurrentOvertimeBillingMonth();
      const opts = [prevMonthKey(prevMonthKey(base)), prevMonthKey(base), base, nextMonthKey(base), nextMonthKey(nextMonthKey(base))];
      if (selectedYm && !opts.includes(selectedYm)) opts.push(selectedYm);
      opts.sort().reverse();
      sel.innerHTML = opts.map(ym => '<option value="' + escapeHtml(ym) + '"' + (ym === selectedYm ? ' selected' : '') + '>دوره ' + escapeHtml(formatMonthLabel(ym)) + '</option>').join('');
    }
    function syncOtBillingMonthHint() {
      const d = (document.getElementById('otDate')?.value || '').trim();
      const norm = normalizeDateStr(d, true);
      if (norm) populateOtBillingMonthSelect(getOvertimeBillingMonthForDate(norm));
    }
    function editOvertimeLog(id) {
      const it = getOvertimeLogs().find(x => x.id === id);
      if (!it) return;
      if (document.getElementById('otEditId')) document.getElementById('otEditId').value = it.id;
      if (document.getElementById('otTitle')) document.getElementById('otTitle').value = it.title || '';
      if (document.getElementById('otHours')) document.getElementById('otHours').value = String(it.hours || '');
      if (document.getElementById('otDate')) document.getElementById('otDate').value = it.date || todayJalali();
      populateOtBillingMonthSelect(getOvertimeItemBillingMonth(it));
      if (document.getElementById('otFormTitle')) document.getElementById('otFormTitle').textContent = 'ویرایش اضافه‌کاری';
      if (document.getElementById('otSubmitBtn')) document.getElementById('otSubmitBtn').textContent = 'ذخیره تغییرات';
      if (document.getElementById('otCancelEditBtn')) document.getElementById('otCancelEditBtn').style.display = '';
      toggleOvertimeForm(true);
      syncOvertimeChipActive();
      document.getElementById('otTitle')?.focus();
    }
    function openOvertimeSheet(ym, showForm) {
      _otViewYm = ym || getCurrentOvertimeBillingMonth();
      cancelOvertimeEdit();
      const dInp = document.getElementById('otDate');
      if (dInp) dInp.value = todayJalali();
      populateOtBillingMonthSelect(getOvertimeBillingMonthForDate(todayJalali()));
      renderOvertimeSheet();
      const st = getOvertimeMonthStats(_otViewYm);
      toggleOvertimeForm(typeof showForm === 'boolean' ? showForm : !st.count);
      openSheet('overtimeSheet');
    }
    function shiftOvertimeMonth(delta) {
      const cur = _otViewYm || getCurrentOvertimeBillingMonth();
      _otViewYm = delta < 0 ? prevMonthKey(cur) : nextMonthKey(cur);
      renderOvertimeSheet();
    }
    function renderOvertimeSheet() {
      const ym = _otViewYm || getCurrentOvertimeBillingMonth();
      const lbl = document.getElementById('otMonthLabel');
      if (lbl) lbl.textContent = 'دوره ' + (typeof formatMonthLabel === 'function' ? formatMonthLabel(ym) : ym);
      const st = getOvertimeMonthStats(ym);
      const statsBox = document.getElementById('otMonthStats');
      if (statsBox) {
        statsBox.innerHTML =
          '<span class="ot-hero-hrs">' + formatHoursFa(st.hours) + '</span>' +
          (st.settled
            ? '<span class="ot-pay-sub" style="color:var(--success);">تسویه‌شده' + (st.settledInfo && st.settledInfo.amount > 0 ? (' · ' + maskAmt(fmt(st.settledInfo.amount)) + ' ت') : ' (همراه حقوق)') + '</span>'
            : (st.payout > 0
                ? '<span class="ot-pay-sub">' + maskAmt(fmt(st.payout)) + ' ت</span>'
                : '<span class="ot-hero-cnt">' + (st.count ? (toFa(st.count) + ' مورد باز') : 'بدون ثبت') + '</span>'));
      }
      const rateBar = document.getElementById('otRateBar');
      if (rateBar) {
        const r = getOvertimeHourlyRate();
        const cut = getOvertimeCutoffDay();
        rateBar.innerHTML =
          '<span>' + (r > 0 ? ('نرخ: <strong>' + fmt(r) + ' ت</strong>') : 'نرخ ساعتی: نامشخص') + ' · برش دوره: <strong>' + (cut >= 31 ? 'آخر ماه' : ('روز ' + toFa(cut))) + '</strong></span>' +
          '<div style="display:flex;gap:10px;">' +
            '<button type="button" class="ot-inline-link" onclick="promptOvertimeCutoffDay()">روز برش</button>' +
            '<button type="button" class="ot-inline-link" onclick="promptOvertimeHourlyRate()">نرخ</button>' +
          '</div>';
      }
      const settleBar = document.getElementById('otSettleBar');
      if (settleBar) {
        if (st.count > 0 && !st.settled) {
          settleBar.innerHTML =
            '<div class="btn-row">' +
              '<button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="settleOvertimeMonth(\'' + escJsAttr(ym) + '\', \'with_salary\', 0)">تسویه دوره (همراه حقوق)</button>' +
              '<button type="button" class="btn btn-soft btn-sm" onclick="promptSettleOvertimeSeparate(\'' + escJsAttr(ym) + '\')">واریز جدا</button>' +
            '</div>';
        } else if (st.settled) {
          settleBar.innerHTML =
            '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:12px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.22);font-size:12px;">' +
              '<span style="color:var(--success);font-weight:700;">این دوره تسویه و از نمای اصلی آرشیو شد</span>' +
              '<button type="button" class="ot-inline-link" style="color:var(--danger);" onclick="unsettleOvertimeMonth(\'' + escJsAttr(ym) + '\')">لغو تسویه</button>' +
            '</div>';
        } else {
          settleBar.innerHTML = '';
        }
      }
      const listBox = document.getElementById('otMonthList');
      if (listBox) {
        if (!st.items.length) {
          listBox.innerHTML = '<div class="card empty-state" style="padding:14px;font-size:12.5px;">در این دوره اضافه‌کاری ثبت نشده است.</div>';
        } else {
          const sorted = st.items.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
          listBox.innerHTML = '<div class="tx-group-box">' + sorted.map(_renderOvertimeRowHtml).join('') + '</div>';
        }
      }
      // آرشیو ماه‌به‌ماه همه دوره‌های دارای اضافه‌کاری
      const archBox = document.getElementById('otArchiveGrouped');
      if (archBox) {
        const allLogs = getOvertimeLogs();
        const months = Array.from(new Set(allLogs.map(getOvertimeItemBillingMonth))).sort().reverse();
        if (months.length <= 1 && (!months.length || months[0] === ym)) {
          archBox.innerHTML = '';
        } else {
          archBox.innerHTML =
            '<div style="font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:6px;">همه دوره‌های ماهانه</div>' +
            '<div class="tx-group-box">' + months.map(mKey => {
              const ms = getOvertimeMonthStats(mKey);
              const isCur = mKey === ym;
              return '<button type="button" class="row-card fintech-item" style="width:100%;text-align:right;cursor:pointer;' + (isCur ? 'border-color:var(--primary);' : '') + '" onclick="_otViewYm=\'' + escJsAttr(mKey) + '\'; renderOvertimeSheet();">' +
                '<div class="fintech-item-top" style="align-items:center;">' +
                  '<div class="fintech-item-body">' +
                    '<div class="fintech-item-title-row"><span class="fintech-item-title">دوره ' + escapeHtml(formatMonthLabel(mKey)) + '</span>' +
                      (ms.settled ? '<span style="font-size:10px;color:var(--success);font-weight:700;">تسویه‌شده</span>' : '<span style="font-size:10px;color:var(--warn);font-weight:700;">باز</span>') +
                    '</div>' +
                    '<div class="fintech-item-sub">' + toFa(ms.count) + ' مورد' + (ms.settledInfo && ms.settledInfo.amount > 0 ? (' · ' + maskAmt(fmt(ms.settledInfo.amount)) + ' ت') : (ms.settled ? ' · همراه حقوق' : '')) + '</div>' +
                  '</div>' +
                  '<span class="goal-pct-pill ot-hrs-pill">' + formatHoursFa(ms.hours) + '</span>' +
                '</div>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
    }
    function submitOvertimeForm(e) {
      if (e) e.preventDefault();
      const editId = (document.getElementById('otEditId')?.value || '').trim();
      const title = (document.getElementById('otTitle')?.value || '').trim() || 'اضافه‌کاری';
      const rawH = toEn(document.getElementById('otHours')?.value || '').replace(/٫/g, '.').replace(/[^\d.]/g, '');
      const hours = Math.round((parseFloat(rawH) || 0) * 100) / 100;
      const date = toEn(document.getElementById('otDate')?.value || '').trim() || todayJalali();
      const billingMonth = (document.getElementById('otBillingMonth')?.value || '').trim() || getOvertimeBillingMonthForDate(date);
      if (!(hours > 0 && hours <= 24)) { showToast('ساعت معتبر (بین ۰ تا ۲۴) وارد کن'); return; }
      const list = getOvertimeLogs();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx !== -1) {
          list[idx] = Object.assign({}, list[idx], { title, hours, date, billingMonth });
          saveOvertimeLogs(list);
          _otViewYm = billingMonth;
          cancelOvertimeEdit();
          renderOvertimeSheet();
          showToast('تغییرات اضافه‌کاری ذخیره شد');
          return;
        }
      }
      list.unshift({ id: genId('ot'), date, billingMonth, title, hours });
      saveOvertimeLogs(list);
      _otViewYm = billingMonth;
      cancelOvertimeEdit();
      renderOvertimeSheet();
      showToast(formatHoursFa(hours) + ' اضافه‌کاری در دوره ' + formatMonthLabel(billingMonth) + ' ثبت شد');
    }
    function deleteOvertimeLog(id) {
      const list = getOvertimeLogs();
      const target = list.find(x => x.id === id);
      if (!target) return;
      const prevSnap = JSON.parse(JSON.stringify(list));
      saveOvertimeLogs(list.filter(x => x.id !== id));
      if ((document.getElementById('otEditId')?.value || '') === id) cancelOvertimeEdit();
      showUndoToast('اضافه‌کاری «' + (target.title || 'اضافه‌کاری') + '» حذف شد', () => {
        saveOvertimeLogs(prevSnap);
        showToast('حذف اضافه‌کاری لغو شد');
      });
    }

    (function initMainTabSwipe() {
      let sx = 0, sy = 0, st = 0, tracking = false;
      function hasHScrollAncestor(el) {
        let cur = el;
        while (cur && cur !== document.body) {
          if (cur.nodeType === 1) {
            const cls = cur.className || '';
            if (typeof cls === 'string' && /(?:cards-carousel|bank-cards-scroll|due-strip-scroll|seg-tabs|pills|filter-chips|vc-chips|segmented)/.test(cls)) return true;
            const cs = getComputedStyle(cur);
            if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && cur.scrollWidth > cur.clientWidth + 6) return true;
          }
          cur = cur.parentElement;
        }
        return false;
      }
      document.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) { tracking = false; return; }
        if (typeof anySheetOpen === 'function' && anySheetOpen()) { tracking = false; return; }
        if (document.querySelector('.modal.open, #fabMenu.open, .popover-menu.open')) { tracking = false; return; }
        const t = e.target;
        if (t && t.closest && t.closest('input, textarea, select, [contenteditable]')) { tracking = false; return; }
        if (hasHScrollAncestor(t)) { tracking = false; return; }
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
        tracking = true;
      }, { passive: true });
      document.addEventListener('touchend', (e) => {
        if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        const dt = Date.now() - st;
        if (dt > 650 || Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.75) return;
        const tabs = Array.from(document.querySelectorAll('#bottomNav .nav-btn[data-view]'))
          .filter(btn => btn.offsetParent !== null)
          .map(btn => btn.getAttribute('data-view'));
        if (tabs.length < 2) return;
        const idx = tabs.indexOf(activeView);
        if (idx === -1) return;
        // RTL layout: dragging finger right (dx > 0) pulls next tab from the left; dragging left (dx < 0) goes back right
        const nextIdx = dx > 0 ? idx + 1 : idx - 1;
        if (nextIdx < 0 || nextIdx >= tabs.length) return;
        if (typeof haptic === 'function') haptic(10);
        switchView(tabs[nextIdx], dx > 0 ? 'next' : 'prev');
      }, { passive: true });
      document.addEventListener('touchcancel', () => { tracking = false; }, { passive: true });
    })();
    function releaseCustomLock(id) {
      const l = getCustomLocks().find(x => x.id === id);
      saveCustomLocks(getCustomLocks().filter(x => x.id !== id));
      renderHome();
      showToast(l ? ('قفل «' + l.title + '» آزاد شد') : 'قفل آزاد شد');
    }
    function setReminderLock(id, on) {
      const list = getReminders();
      const r = list.find(x => x.id === id);
      if (!r) return;
      r.locked = !!on;
      if (r.locked && !r.card) r.card = resolveActiveCardName('');
      saveReminders(list);
      renderHome(); renderReminders();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      showToast(on ? 'یادآور روی کارت قفل شد' : 'قفل یادآور برداشته شد');
    }
    // همه موارد قفل‌شده برای نمایش یکجا
    function getLockItems() {
      const items = [];
      const _curM = monthKeyFromDate(todayJalali());
      getLockedBills().forEach(b => {
        if (b.locked === false || billIsFinished(b)) return;
        const amt = billLockedAmount(b);
        const inf = billDueInfo(b);
        let subTxt = billDueTag(inf);
        if (amt <= 0) {
          if (!isCardActiveName(b.card)) subTxt = 'کارت بایگانی‌شده (در کل قفل حساب نمی‌شود)';
          else if (b.startMonth && b.startMonth > _curM) subTxt = 'شروع از ' + toFa(b.startMonth) + ' (قفل این ماه: ۰ ت)';
          else subTxt = 'تسویه این ماه (قفل این ماه: ۰ ت)';
        }
        items.push({ kind: 'bill', tag: 'قسط', title: b.title, amount: amt > 0 ? amt : (Number(b.amount) || 0), activeLock: amt > 0, card: b.card, sub: subTxt, unlock: "toggleLockedBillLock('" + escJsAttr(b.id) + "')" });
      });
      getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !!d.locked && (Number(d.amount) || 0) > 0 && isCardActiveName(d.card)).forEach(d => {
        items.push({ kind: 'debt', tag: 'بدهی', title: 'بدهی به ' + d.person, amount: Number(d.amount) || 0, activeLock: true, card: d.card, sub: d.dueDate ? ('سررسید ' + toFa(d.dueDate)) : '', unlock: "toggleDebtLock('" + escJsAttr(d.id) + "')" });
      });
      getGoals().filter(g => !!g.locked).forEach(g => {
        const want = goalLockWant(g);
        const hasActiveCard = !!(g.card && isCardActiveName(g.card));
        const active = hasActiveCard && want > 0;
        const subTxt = !g.card ? 'بدون کارت متصل (از موجودی کسر نمی‌شود)' : (!hasActiveCard ? 'کارت بایگانی‌شده' : 'حداکثر تا موجودی آزاد کارت');
        items.push({ kind: 'goal', tag: 'هدف', title: g.title, amount: want > 0 ? want : (Number(g.target) || 0), activeLock: active, card: g.card || '', sub: subTxt, unlock: "toggleGoalLock('" + escJsAttr(g.id) + "')" });
      });
      getSubs().filter(s => s.active !== false && !!s.locked && isCardActiveName(s.card)).forEach(s => {
        const amt = subAmountToToman(s);
        const paidThisM = !!subMonthEntry(s, _curM);
        const activeNow = isSubLockedNow(s);
        const nextM = nextMonthKey(_curM);
        const nextName = JALALI_MONTHS[Number(nextM.split('/')[1]) - 1] || nextM;
        const subTxt = activeNow
          ? (paidThisM ? ('قفل‌شده برای ' + nextName + ' (دوره جدید)') : ('روز ' + toFa(s.renewDay || 1) + ' ماه'))
          : 'پرداخت‌شده این ماه (قفل فعلی: ۰ ت)';
        if (amt > 0) {
          items.push({ kind: 'sub', tag: 'اشتراک', id: s.id, title: 'اشتراک ' + s.title, card: s.card, amount: amt, activeLock: activeNow, sub: subTxt, unlock: "toggleSubLock('" + escJsAttr(s.id) + "')" });
        }
      });
      getCustomLocks().filter(l => isCardActiveName(l.card)).forEach(l => {
        items.push({ kind: 'custom', tag: 'دلخواه', title: l.title, amount: Number(l.amount) || 0, activeLock: true, card: l.card, sub: '', unlock: "releaseCustomLock('" + escJsAttr(l.id) + "')" });
      });
      getReminders().filter(r => !r.done && !r.linkedBillId && !!r.locked).forEach(r => {
        const amt = Number(r.amount) || 0;
        const active = amt > 0 && !!(r.card && isCardActiveName(r.card));
        const subParts = [];
        if (r.dueDate) subParts.push('سررسید ' + toFa(r.dueDate));
        if (!active) subParts.push(!r.card ? 'بدون کارت متصل' : (amt <= 0 ? 'بدون مبلغ' : 'کارت بایگانی‌شده'));
        items.push({ kind: 'rem', tag: 'یادآور', title: r.title, amount: amt, activeLock: active, card: r.card || '', sub: subParts.join(' • '), unlock: "setReminderLock('" + escJsAttr(r.id) + "', false)" });
      });
      return items;
    }
    function openLockSheet() {
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      const sel = document.getElementById('clCard');
      if (sel) sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const t = document.getElementById('clTitle'); if (t) t.value = '';
      const am = document.getElementById('clAmount'); if (am) am.value = '';
      renderLockBillPick();
      openSheet('lockSheet');
    }
    let lockPickTab = 'bills';
    function setLockPickTab(t) { lockPickTab = t; renderLockBillPick(); }
    function renderLockBillPick() {
      const box = document.getElementById('lockBillPick');
      if (!box) return;
      const curM = monthKeyFromDate(todayJalali());
      const bills = getLockedBills().filter(b => b.locked === false && !billIsFinished(b));
      const goals = getGoals().filter(g => !g.locked && (g.card && isCardActiveName(g.card) || g.mode === 'box'));
      const debts = getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !d.locked && (Number(d.amount) || 0) > 0);
      const subs = getSubs().filter(s => s.active !== false && !s.locked && !subMonthEntry(s, curM));
      const totalAvail = bills.length + goals.length + debts.length + subs.length;
      if (!totalAvail) { box.innerHTML = ''; return; }
      const tabs = [
        ['bills', 'اقساط', bills.length],
        ['goals', 'اهداف', goals.length],
        ['debts', 'قرض و دنگ', debts.length],
        ['subs', 'اشتراک‌ها', subs.length]
      ].filter(x => x[2] > 0);
      if (!tabs.some(x => x[0] === lockPickTab)) lockPickTab = tabs[0][0];
      let rows = '';
      if (lockPickTab === 'bills') {
        rows = bills.map(b => '<div class="row-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="min-width:0;"><div class="row-title">' + escapeHtml(b.title) + '</div><div class="row-sub">' + maskAmt(fmt(b.amount)) + ' ت • کارت ' + escapeHtml(b.card) + '</div></div><button type="button" class="mini-btn" style="color:var(--primary);" onclick="toggleLockedBillLock(\'' + escJsAttr(b.id) + '\'); renderLockBillPick();">قفل کن</button></div>').join('');
      } else if (lockPickTab === 'goals') {
        rows = goals.map(g => '<div class="row-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="min-width:0;"><div class="row-title">' + escapeHtml(g.title) + '</div><div class="row-sub">هدف ' + maskAmt(fmt(g.target)) + ' ت • کارت ' + escapeHtml(g.card) + '</div></div><button type="button" class="mini-btn" style="color:var(--primary);" onclick="toggleGoalLock(\'' + escJsAttr(g.id) + '\'); renderLockBillPick();">قفل کن</button></div>').join('');
      } else if (lockPickTab === 'debts') {
        rows = debts.map(d => '<div class="row-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="min-width:0;"><div class="row-title">بدهی به ' + escapeHtml(d.person) + '</div><div class="row-sub">' + maskAmt(fmt(d.amount)) + ' ت • ' + (d.card ? ('کارت ' + escapeHtml(d.card)) : 'کارت اصلی') + '</div></div><button type="button" class="mini-btn" style="color:var(--primary);" onclick="toggleDebtLock(\'' + escJsAttr(d.id) + '\'); renderLockBillPick();">قفل کن</button></div>').join('');
      } else if (lockPickTab === 'subs') {
        rows = subs.map(s => '<div class="row-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="min-width:0;"><div class="row-title">' + escapeHtml(s.title) + '</div><div class="row-sub">' + maskAmt(fmt(subAmountToToman(s))) + ' ت • ' + (s.card ? ('کارت ' + escapeHtml(s.card)) : 'کارت اصلی') + '</div></div><button type="button" class="mini-btn" style="color:var(--primary);" onclick="toggleSubLock(\'' + escJsAttr(s.id) + '\'); renderLockBillPick();">قفل کن</button></div>').join('');
      }
      box.innerHTML =
        '<div class="row-sub" style="font-weight:700;margin-bottom:6px;">قفل سریع از برنامه‌ریزی مالی</div>' +
        '<div class="lock-pick-tabs">' + tabs.map(([k, lbl, n]) => '<button type="button" class="cd-fchip' + (lockPickTab === k ? ' active' : '') + '" onclick="setLockPickTab(\'' + k + '\')">' + lbl + ' (' + toFa(n) + ')</button>').join('') + '</div>' +
        '<div class="tx-group-box" style="margin-bottom:12px;">' + rows + '</div>';
    }
    function submitCustomLock(e) {
      e.preventDefault();
      const title = ((document.getElementById('clTitle') || {}).value || '').trim();
      const amount = parseNum((document.getElementById('clAmount') || {}).value || '0');
      const card = (document.getElementById('clCard') || {}).value || '';
      if (!title) return showToast('برای قفل یک عنوان بنویس (مثلاً دارو، اجاره)');
      if (!(amount > 0)) return showToast('مبلغ قفل را وارد کن');
      if (!card) return showToast('اول یک کارت بانکی اضافه کن');
      const list = getCustomLocks();
      list.push({ id: genId('cl'), title: title, amount: amount, card: card, date: todayJalali() });
      saveCustomLocks(list);
      closeSheet('lockSheet');
      renderHome();
      showToast(fmt(amount) + ' ت روی کارت ' + card + ' قفل شد');
    }
    function getLockedDebtsForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !!d.locked && d.card === cardName && (Number(d.amount) || 0) > 0)
        .reduce((s, d) => s + (Number(d.amount) || 0), 0);
    }
    function isSubLockedNow(s) {
      if (!s || s.active === false || !s.locked || !isCardActiveName(s.card)) return false;
      const curM = monthKeyFromDate(todayJalali());
      if (!subMonthEntry(s, curM)) return true;
      const nextM = nextMonthKey(curM);
      const activeLockM = getActiveLockMonth();
      if ((activeLockM === nextM || s.earlyLockMonth === nextM) && !subMonthEntry(s, nextM)) return true;
      return false;
    }
    function getLockedSubsForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getSubs().filter(s => s.card === cardName && isSubLockedNow(s))
        .reduce((sum, s) => sum + subAmountToToman(s), 0);
    }
    function getBaseLockedForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      const mSum = getLockedBills().filter(b => b.card === cardName).reduce((s, b) => s + billLockedAmount(b), 0);
      const rSum = getLockedReminders().filter(r => r.card === cardName).reduce((s, r) => s + (Number(r.amount) || 0), 0);
      const dSum = getLockedDebtsForCard(cardName);
      const sSum = getLockedSubsForCard(cardName);
      return mSum + rSum + dSum + sSum + getCustomLocksForCard(cardName);
    }
    // مبلغی که کاربر برای قفل هدف انتخاب کرده (خالی = کل مبلغ هدف)؛ هرگز بیشتر از خود هدف نیست
    function goalLockWant(g) {
      if (!g) return 0;
      const t = Math.max(0, Number(g.target) || 0);
      if (g.mode === 'box') return Math.max(0, Number(g.savedAmount) || 0);
      const la = Math.max(0, Number(g.lockAmount) || 0);
      if (g.lockBasis === 'saved') {
        const sv = la > 0 ? la : Math.max(0, Number(g.savedAmount) || 0);
        return Math.min(sv, t || sv);
      }
      return la > 0 ? Math.min(la, t) : t;
    }
    function getLockedGoalsForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      const acc = (state.accounts || []).find(a => !a.archived && a.name === cardName);
      const avail = Math.max(0, (acc ? (acc.currentBalance || 0) : 0) - getBaseLockedForCard(cardName));
      const want = getGoals().filter(g => !!g.locked && g.card === cardName)
        .reduce((s, g) => s + goalLockWant(g), 0);
      return Math.min(avail, want);
    }
    function getLockedForCard(cardName) {
      if (!isCardActiveName(cardName)) return 0;
      return getBaseLockedForCard(cardName) + getLockedGoalsForCard(cardName);
    }
    function getTotalLockedThisMonth() {
      const mSum = getLockedBills().reduce((s, b) => s + billLockedAmount(b), 0);
      const rSum = getLockedReminders().filter(r => isCardActiveName(r.card)).reduce((s, r) => s + (Number(r.amount) || 0), 0);
      const dSum = getDebts().filter(d => !d.settled && d.type === 'owed_by_me' && !!d.locked && isCardActiveName(d.card)).reduce((s, d) => s + (Number(d.amount) || 0), 0);
      const gCards = new Set(getGoals().filter(g => !!g.locked && g.card && isCardActiveName(g.card) && goalLockWant(g) > 0).map(g => g.card));
      let gSum = 0;
      gCards.forEach(cn => { gSum += getLockedGoalsForCard(cn); });
      const sSum = getSubs().filter(s => isSubLockedNow(s)).reduce((sum, s) => sum + subAmountToToman(s), 0);
      const cSum = getCustomLocks().filter(l => isCardActiveName(l.card)).reduce((s, l) => s + (Number(l.amount) || 0), 0);
      return mSum + rSum + dSum + sSum + gSum + cSum;
    }
    function reconcileLockedBillsWithTransactions() {
      if (!state || !Array.isArray(state.transactions)) return;
      const list = getLockedBills();
      const curM = monthKeyFromDate(todayJalali());
      let changed = false;
      if (!state.transactions.length && !isTxDataReady()) return;
      list.forEach(b => {
        const pm = billPaidMonths(b);
        const before = JSON.stringify(pm);
        Object.keys(pm).forEach(ym => {
          const id = String(pm[ym] || '').replace(/^ext:/, '');
          if (id && id !== 'legacy' && id !== 'manual' && !state.transactions.some(t => t.id === id)) delete pm[ym];
        });
        if (!b.startMonth) { b.startMonth = Object.keys(pm).sort()[0] || curM; changed = true; }
        if (JSON.stringify(pm) !== before || !b.paidMonths) {
          b.paidMonths = pm;
          const last = Object.keys(pm).sort().pop() || '';
          b.paidMonth = last; b.lastPaidTxId = last ? String(pm[last]).replace(/^ext:/, '') : '';
          changed = true;
        }
      });
      if (changed) {
        lsSetArrayCached(LOCKED_KEY, list);
        queueCloudExtrasSync('lockedBills', list);
      }
    }
    function toggleLockedBillLock(id) {
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return;
      b.locked = (b.locked === false) ? true : false;
      saveLockedBills(list);
      renderLockedBillsList();
      renderWalletPlanPane();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      showToast(b.locked ? ('قسط «' + b.title + '» روی کارت ' + b.card + ' قفل شد') : ('قفل قسط «' + b.title + '» برداشته شد'));
    }
    function openLockedBillsSheet(isEdit) {
      if (!isEdit) {
        const lid = document.getElementById('lbEditId'); if (lid) lid.value = '';
        const lt = document.getElementById('lbTitle'); if (lt) lt.value = '';
        const la = document.getElementById('lbAmount'); if (la) la.value = '';
        const ld = document.getElementById('lbDay'); if (ld) ld.value = '15';
        const lk = document.getElementById('lbLocked'); if (lk) lk.checked = false;
        const lt2 = document.getElementById('lbTotal'); if (lt2) lt2.value = '';
        const lp = document.getElementById('lbPaidBefore'); if (lp) lp.value = '';
        const lfd = document.getElementById('lbFirstDate'); if (lfd) lfd.value = '';
        const lf = document.getElementById('lbFirst'); if (lf) lf.value = 'cur';
        const lfw = document.getElementById('lbFirstWrap'); if (lfw) lfw.style.display = '';
        const lst = document.getElementById('lbSheetTitle'); if (lst) lst.textContent = 'قسط جدید';
        const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره قسط';
      }
      const sel = document.getElementById('lbCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      renderLockedBillsList();
      openSheet('lockedBillsSheet');
    }
    function renderLockedBillsList() {
      const curM = monthKeyFromDate(todayJalali());
      const box = document.getElementById('lockedBillsList');
      if (!box || box.style.display === 'none') return;
      const list = getLockedBills();
      if (!list.length) {
        box.innerHTML = '<div class="row-card" style="text-align:center;color:var(--muted);font-size:12px;">هنوز هزینه قفل‌شده‌ای ثبت نکردی (مثلاً قسط وام مهر یا دارو).</div>';
        return;
      }
      box.innerHTML = list.map(b => {
        const info = billDueInfo(b);
        const isPaid = info.paid;
        return '<div class="row-card">' +
          '<div class="row-head"><span class="row-title" style="display:inline-flex;align-items:center;gap:5px;">' + escapeHtml(b.title) + (b.locked !== false ? LOCK_ICON_SVG : '') + '</span><strong style="color:' + (isPaid ? 'var(--success)' : 'var(--warn)') + ';">' + (isPaid ? 'پرداخت‌شده این ماه ' : (maskAmt(fmt(b.amount)) + ' تومان')) + '</strong></div>' +
          '<div class="row-sub">کارت: ' + escapeHtml(b.card) + '، روز ' + toFa(b.payDay || 1) + ' هر ماه، <span style="color:' + (!isPaid && info.daysLeft < 0 ? 'var(--danger)' : 'var(--muted)') + ';">' + billDueTag(info) + '</span></div>' +
          '<div class="btn-row" style="margin-top:7px;">' +
            (!isPaid ? '<button type="button" class="btn btn-primary btn-sm" onclick="payLockedBill(\'' + escJsAttr(b.id) + '\')">پرداخت شد + کسر از کارت</button>' : '<button type="button" class="mini-btn btn-unpaid-red" onclick="unpayLockedBill(\'' + escJsAttr(b.id) + '\')">پرداخت نشده</button>') +
            '<button type="button" class="mini-btn" onclick="editLockedBill(\'' + escJsAttr(b.id) + '\')">ویرایش</button>' +
            '<button type="button" class="mini-btn del" onclick="deleteLockedBill(\'' + escJsAttr(b.id) + '\')">حذف</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    function editLockedBill(id) {
      const b = getLockedBills().find(x => x.id === id);
      if (!b) return;
      openLockedBillsSheet(true);
      document.getElementById('lbEditId').value = b.id;
      document.getElementById('lbTitle').value = b.title || '';
      setMoneyInput('lbAmount', b.amount || 0);
      if (b.card) document.getElementById('lbCard').value = b.card;
      document.getElementById('lbDay').value = String(b.payDay || b.dueDay || 15);
      const lk = document.getElementById('lbLocked'); if (lk) lk.checked = b.locked !== false;
      const lt2 = document.getElementById('lbTotal'); if (lt2) lt2.value = billTotalCount(b) ? String(billTotalCount(b)) : '';
      const lp = document.getElementById('lbPaidBefore'); if (lp) lp.value = billPaidBefore(b) ? String(billPaidBefore(b)) : '';
      const lfw = document.getElementById('lbFirstWrap'); if (lfw) lfw.style.display = '';
      const lfd = document.getElementById('lbFirstDate');
      if (lfd) lfd.value = b.startMonth ? billDueDateFor(b, b.startMonth) : '';
      const lst = document.getElementById('lbSheetTitle'); if (lst) lst.textContent = 'ویرایش قسط';
      const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره تغییرات';
    }
    function setBillFirstPreset(mode) {
      const curM = monthKeyFromDate(todayJalali());
      const lfd = document.getElementById('lbFirstDate');
      const dayEl = document.getElementById('lbDay');
      const curDay = Math.min(30, Math.max(1, parseInt(toEn(normFa((dayEl && dayEl.value) || '15')), 10) || 15));
      if (mode === 'cur') {
        if (lfd) lfd.value = curM + '/' + String(curDay).padStart(2, '0');
      } else if (mode === 'next1') {
        if (lfd) lfd.value = nextMonthKey(curM) + '/01';
        if (dayEl) dayEl.value = '1';
      } else if (mode === 'next') {
        if (lfd) lfd.value = nextMonthKey(curM) + '/' + String(curDay).padStart(2, '0');
      }
    }
    function syncBillDayFromFirstDate() {
      const lfd = document.getElementById('lbFirstDate');
      const dayEl = document.getElementById('lbDay');
      if (!lfd || !dayEl) return;
      const norm = normalizeDateStr(lfd.value, true);
      if (norm) {
        const parts = parseJalaliParts(norm);
        if (parts && parts[2]) dayEl.value = String(Math.min(30, parts[2]));
      }
    }
    function syncBillFirstDateFromDay() {
      const lfd = document.getElementById('lbFirstDate');
      const dayEl = document.getElementById('lbDay');
      if (!lfd || !dayEl || !lfd.value.trim()) return;
      const norm = normalizeDateStr(lfd.value, true);
      const dVal = parseInt(toEn(normFa(dayEl.value)), 10);
      if (norm && dVal >= 1 && dVal <= 31) {
        const parts = parseJalaliParts(norm);
        if (parts && parts[0] && parts[1]) {
          lfd.value = parts[0] + '/' + String(parts[1]).padStart(2, '0') + '/' + String(Math.min(30, dVal)).padStart(2, '0');
        }
      }
    }
    function submitLockedBill(e) {
      e.preventDefault();
      const editId = (document.getElementById('lbEditId') || {}).value || '';
      const title = document.getElementById('lbTitle').value.trim();
      const amount = parseNum(document.getElementById('lbAmount').value);
      const card = document.getElementById('lbCard').value;
      const payDayRaw = parseInt(toEn(normFa(document.getElementById('lbDay').value)), 10);
      const locked = document.getElementById('lbLocked') ? !!document.getElementById('lbLocked').checked : true;
      if (!title || amount <= 0) return;
      // v58: قسط حتماً روز سررسید مشخص دارد (یادآورش همان روز است)
      if (!(payDayRaw >= 1 && payDayRaw <= 31)) return showToast('روز سررسید قسط را وارد کن (۱ تا ۳۰)');
      const payDay = Math.min(30, payDayRaw);
      const totalCount = Math.max(0, parseInt(toEn(normFa((document.getElementById('lbTotal') || {}).value || '')), 10) || 0);
      const paidBefore = Math.max(0, parseInt(toEn(normFa((document.getElementById('lbPaidBefore') || {}).value || '')), 10) || 0);
      if (totalCount && paidBefore >= totalCount) return showToast('همه ' + toFa(totalCount) + ' قسط پرداخت شده؛ نیازی به ثبت نیست');
      const curM = monthKeyFromDate(todayJalali());
      const firstRaw = ((document.getElementById('lbFirstDate') || {}).value || '').trim();
      const firstDateNorm = firstRaw ? normalizeDateStr(firstRaw, true) : '';
      if (firstRaw && !firstDateNorm) return showToast('تاریخ اولین قسط معتبر نیست (مثلاً 1405/10/01)');
      const first = (document.getElementById('lbFirst') || {}).value || 'cur';
      const derivedStartMonth = firstDateNorm ? monthKeyFromDate(firstDateNorm) : (first === 'next' ? nextMonthKey(curM) : curM);
      const derivedPayDay = payDay;
      const list = getLockedBills();
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) {
          list[idx] = Object.assign({}, list[idx], { title, amount, card, payDay: derivedPayDay, locked, totalCount, paidBefore, startMonth: firstDateNorm ? derivedStartMonth : (list[idx].startMonth || curM) });
        } else {
          list.push({ id: editId, title, amount, card, payDay: derivedPayDay, locked, totalCount, paidBefore, paidMonth: '', startMonth: derivedStartMonth });
        }
      } else {
        list.push({ id: genId('lb'), title, amount, card, payDay: derivedPayDay, locked, totalCount, paidBefore, paidMonth: '', startMonth: derivedStartMonth });
      }
      saveLockedBills(list);
      document.getElementById('lbEditId').value = '';
      document.getElementById('lbTitle').value = '';
      document.getElementById('lbAmount').value = '';
      const lk = document.getElementById('lbLocked'); if (lk) lk.checked = false;
      const lbtn = document.getElementById('lbSubmitBtn'); if (lbtn) lbtn.textContent = 'ذخیره قسط';
      closeSheet('lockedBillsSheet');
      const lfdClr = document.getElementById('lbFirstDate'); if (lfdClr) lfdClr.value = '';
      renderLockedBillsList();
      renderWalletPlanPane();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      showToast(editId ? 'قسط ویرایش شد' : (locked ? ('قسط ثبت و روی کارت ' + card + ' قفل شد') : 'قسط ثبت شد'));
    }
    // پرداخت قسط — تنها مسیر پرداخت (از لیست، یادآور، صدا، تقویم و پیامک)
    // opts.txId: تراکنش موجود (مثلاً از پیامک) به‌جای ساخت تراکنش جدید؛ opts.ym: ماه مشخص
    function payLockedBill(id, opts) {
      opts = opts || {};
      const curM = monthKeyFromDate(todayJalali());
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return false;
      const unpaid = billUnpaidMonths(b);
      const infFallback = billDueInfo(b);
      const ym = opts.ym || unpaid[0] || (!infFallback.finished ? infFallback.ym : '') || '';
      if (!ym || isBillPaid(b, ym)) { showToast('همه اقساط «' + b.title + '» پرداخت شده است'); return false; }
      let txRef = '';
      if (opts.manual) {
        txRef = 'manual';
      } else if (opts.txId) {
        txRef = 'ext:' + opts.txId;
      } else {
        const payCard = resolveActiveCardName(b.card);
        if (!payCard) { showToast('هیچ کارت فعالی برای پرداخت قسط نیست'); return false; }
        const txId = genId('tx');
        const mName = JALALI_MONTHS[Number(ym.split('/')[1]) - 1] || '';
        const payAmt = (Number(opts.amount) > 0) ? Math.round(Number(opts.amount)) : b.amount;
        enqueueOp('addTransaction', {
          id: txId, date: todayJalali(), type: 'هزینه', category: 'قسط و قبض',
          amount: payAmt, fromAccount: payCard, toAccount: '', client: '', notes: b.title + (ym !== curM ? (' (قسط ' + mName + ')') : '') + (payAmt !== b.amount ? (' • مبلغ متفاوت') : '')
        }, ym !== curM ? ('قسط ' + mName + ' «' + b.title + '» (' + fmt(payAmt) + ' ت) پرداخت شد') : ('پرداخت قسط (' + fmt(payAmt) + ' ت) ثبت و قفل این ماه آزاد شد'));
        txRef = txId;
      }
      const pm = billPaidMonths(b);
      pm[ym] = txRef;
      b.paidMonths = pm;
      if (!b.paidAmounts || typeof b.paidAmounts !== 'object') b.paidAmounts = {};
      b.paidAmounts[ym] = (Number(opts.amount) > 0) ? Math.round(Number(opts.amount)) : b.amount;
      b.paidMonth = Object.keys(pm).sort().pop();
      b.lastPaidTxId = String(pm[b.paidMonth]).replace(/^ext:/, '');
      if (!b.startMonth) b.startMonth = ym;
      if (b.earlyLockMonth === ym) b.earlyLockMonth = '';
      saveLockedBills(list);
      // یادآورهای متصل به این قسط (تا همین ماه) هم انجام‌شده می‌شوند
      const rems = getReminders();
      let remChanged = false;
      rems.forEach(r => {
        if (!r.done && r.linkedBillId === b.id && monthKeyFromDate(r.dueDate) <= ym) { r.done = true; remChanged = true; }
      });
      if (remChanged) saveReminders(rems);
      if (opts.manual) showToast('قسط «' + b.title + '» پرداخت‌شده علامت خورد (از کارت کسر نشد)');
      else if (opts.txId) showToast('قسط «' + b.title + '» با همین تراکنش پرداخت‌شده علامت خورد');
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      const lfdClr = document.getElementById('lbFirstDate'); if (lfdClr) lfdClr.value = '';
      renderLockedBillsList();
      renderWalletPlanPane();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      return true;
    }
    function payLockedBillCustom(id, targetYm) {
      const b = getLockedBills().find(x => x.id === id);
      if (!b) return;
      const inf = billDueInfo(b);
      const ym = targetYm || inf.ym || '';
      const mLbl = ym ? (JALALI_MONTHS[Number(ym.split('/')[1]) - 1] || ym) : 'این ماه';
      openJibInputSheet({
        title: 'پرداخت با مبلغ متفاوت',
        subtitle: 'مبلغ واقعی قسط ' + mLbl + ' «' + b.title + '» (تومان):',
        value: String(b.amount || ''),
        placeholder: 'مبلغ به تومان',
        isMoney: true,
        onConfirm: function(raw) {
          const amt = parseNum(raw);
          if (!(amt > 0)) return showToast('مبلغ معتبر وارد کن');
          payLockedBill(id, { amount: amt, ym: ym || undefined });
        }
      });
    }
    function unpayLockedBill(id) {
      const list = getLockedBills();
      const b = list.find(x => x.id === id);
      if (!b) return;
      const pm = billPaidMonths(b);
      const ym = Object.keys(pm).sort().pop();
      if (!ym) return;
      const ref = String(pm[ym] || '');
      delete pm[ym];
      b.paidMonths = pm;
      if (b.paidAmounts && b.paidAmounts[ym] != null) delete b.paidAmounts[ym];
      b.paidMonth = Object.keys(pm).sort().pop() || '';
      b.lastPaidTxId = b.paidMonth ? String(pm[b.paidMonth]).replace(/^ext:/, '') : '';
      saveLockedBills(list);
      const rems = getReminders();
      let rc = false;
      // متقارن با payLockedBill: یادآورهای تا این ماه که ماهشان دیگر پرداخت‌شده نیست برمی‌گردند
      rems.forEach(r => {
        const rym = monthKeyFromDate(r.dueDate);
        if (r.done && r.linkedBillId === b.id && rym && rym <= ym && !pm[rym]) { r.done = false; rc = true; }
      });
      if (rc) saveReminders(rems);
      if (!ref.startsWith('ext:') && ref !== 'legacy' && state.transactions.some(t => t.id === ref)) {
        enqueueOp('deleteTransaction', { id: ref }, 'پرداخت قسط لغو و مبلغ به کارت برگشت');
      } else {
        showToast(ref.startsWith('ext:') ? 'قسط پرداخت‌نشده شد (تراکنش بانکی خودش باقی ماند)' : 'وضعیت پرداخت قسط لغو شد');
      }
      renderLockedBillsList();
      if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
    }
    function deleteLockedBill(id) {
      saveLockedBills(getLockedBills().filter(x => x.id !== id));
      const rems = getReminders();
      if (rems.some(r => r.linkedBillId === id)) saveReminders(rems.map(r => r.linkedBillId === id ? Object.assign({}, r, { linkedBillId: '', autoMerged: false }) : r));
      renderLockedBillsList();
      renderWalletPlanPane();
      renderHome();
      renderReminders();
      renderHomeDueBanner();
      showToast('قسط ماهانه حذف شد');
    }

    function getGoals() { return getActiveSectionArray(GOALS_KEY); }
    function saveGoals(arr) { const full = saveMergedSectionArray(GOALS_KEY, arr); queueCloudExtrasSync('goals', full); if (typeof renderWalletPlanPane === 'function') renderWalletPlanPane(); }
    function openGoalsSheet(isEdit) {
      if (!isEdit) {
        const gid = document.getElementById('goalEditId'); if (gid) gid.value = '';
        const gt = document.getElementById('goalTitle'); if (gt) gt.value = '';
        const gtg = document.getElementById('goalTarget'); if (gtg) gtg.value = '';
        const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = '+ افزودن هدف جدید';
        setGoalMode('card');
        const bs = document.getElementById('goalBoxSaved'); if (bs) bs.value = '0';
        const glk = document.getElementById('goalLocked'); if (glk) glk.checked = false;
        const gla = document.getElementById('goalLockAmt'); if (gla) gla.value = '';
        if (typeof setGoalLockBasis === 'function') setGoalLockBasis('target');
        updateGoalLockAmtWrap();
      }
      const sel = document.getElementById('goalCard');
      const accs = getOrderedCards(state.accounts.filter(a => !a.archived));
      sel.innerHTML = accs.map(a => '<option value="' + escapeHtml(a.name) + '">' + escapeHtml(a.name) + '</option>').join('');
      const saveAcc = accs.find(a => a.name.includes('پس'));
      if (saveAcc) sel.value = saveAcc.name;
      renderGoalsList();
      openSheet('goalsSheet');
    }
    function renderGoalsList() {
      const goals = getGoals();
      const box = document.getElementById('goalsList');
      if (!box) return;
      if (!goals.length) {
        box.innerHTML = '<div class="row-card" style="text-align:center;color:var(--muted);font-size:12px;">هنوز هدفی تعریف نکردی (مثلاً خرید لپ‌تاپ ۵۰ میلیون وصل به کارت پس‌انداز).</div>';
        return;
      }
      const remByCard = {};
      state.accounts.forEach(a => { remByCard[a.name] = Math.max(0, (a.currentBalance || 0) - getBaseLockedForCard(a.name)); });
      box.innerHTML = goals.map(g => {
        const isBox = g.mode === 'box';
        let allocated = 0;
        if (isBox) {
          allocated = Math.min(g.target, Math.max(0, Number(g.savedAmount) || 0));
        } else {
          const avail = remByCard[g.card] || 0;
          allocated = Math.min(g.target, avail);
          remByCard[g.card] = Math.max(0, avail - allocated);
        }
        const pct = g.target > 0 ? Math.min(100, Math.round((allocated / g.target) * 100)) : 0;
        const left = Math.max(0, g.target - allocated);
        const gid = escJsAttr(g.id);
        return '<div class="row-card fintech-item goal-row-clean">' +
          '<div class="fintech-item-top" style="align-items:center;">' +
            '<div class="fintech-item-body tappable-body" onclick="editGoal(\'' + gid + '\')" role="button" tabindex="0">' +
              '<div class="fintech-item-title-row"><span class="fintech-item-title">' + escapeHtml(g.title) + '</span>' + (g.locked ? LOCK_ICON_SVG : '') + '</div>' +
              '<div class="fintech-item-sub">' + (isBox ? 'باکس بلوبانک' : ('کارت ' + escapeHtml(g.card))) + ' · ' + (left === 0 ? 'تکمیل شد ' : ('مانده ' + maskAmt(fmt(left)) + ' ت')) + '</div>' +
            '</div>' +
            '<div class="task-row-end">' +
              '<span class="goal-pct-pill">' + toFa(pct) + '٪</span>' +
              '<div class="row-more-wrap">' +
                '<button type="button" class="row-more-btn" aria-label="گزینه‌های هدف" onclick="toggleRowMoreMenu(this, event)">⋯</button>' +
                '<div class="row-more-menu">' +
                  (isBox ? '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); adjustGoalBox(\'' + gid + '\', 1)">+ واریز به باکس</button><button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); adjustGoalBox(\'' + gid + '\', -1)">− برداشت از باکس</button>' : '') +
                  '<button type="button" class="row-more-item" onclick="closeAllRowMoreMenus(); editGoal(\'' + gid + '\')">ویرایش</button>' +
                  '<button type="button" class="row-more-item danger" onclick="closeAllRowMoreMenus(); deleteGoal(\'' + gid + '\')">حذف</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="goal-bar-track"><div class="goal-bar-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="goal-clean-meta">' +
            '<span>' + maskAmt(fmt(allocated)) + ' ت</span>' +
            '<span>از ' + maskAmt(fmt(g.target)) + ' ت</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    function editGoal(id) {
      const g = getGoals().find(x => x.id === id);
      if (!g) return;
      openGoalsSheet(true);
      document.getElementById('goalEditId').value = g.id;
      document.getElementById('goalTitle').value = g.title || '';
      setMoneyInput('goalTarget', g.target || 0);
      setGoalMode(g.mode || 'card');
      if (g.card) document.getElementById('goalCard').value = g.card;
      setMoneyInput('goalBoxSaved', g.savedAmount || 0);
      const glk = document.getElementById('goalLocked'); if (glk) glk.checked = !!g.locked;
      setGoalLockBasis(g.lockBasis || (Number(g.lockAmount) > 0 ? 'saved' : 'target'));
      const gla = document.getElementById('goalLockAmt'); if (gla) { if (Number(g.lockAmount) > 0) setMoneyInput('goalLockAmt', g.lockAmount); else gla.value = ''; }
      updateGoalLockAmtWrap();
      const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = 'ذخیره تغییرات هدف';
    }
    function submitGoal(e) {
      e.preventDefault();
      const editId = (document.getElementById('goalEditId') || {}).value || '';
      const title = document.getElementById('goalTitle').value.trim();
      const target = parseNum(document.getElementById('goalTarget').value);
      const mode = (document.getElementById('goalMode') || {}).value || 'card';
      const bluAcc = state.accounts.find(a => !a.archived && /بلو|blu/i.test(a.name || ''));
      const card = mode === 'box'
        ? (bluAcc ? bluAcc.name : resolveActiveCardName(''))
        : ((document.getElementById('goalCard') || {}).value || resolveActiveCardName(''));
      const savedAmount = mode === 'box' ? parseNum((document.getElementById('goalBoxSaved') || {}).value || '0') : 0;
      const locked = !!(document.getElementById('goalLocked') && document.getElementById('goalLocked').checked);
      const lockBasis = mode === 'box' ? 'saved' : ((document.getElementById('goalLockBasis') || {}).value || 'target');
      const lockAmount = (locked && mode !== 'box' && lockBasis === 'saved') ? Math.min(target, parseNum((document.getElementById('goalLockAmt') || {}).value || '0')) : 0;
      if (!title || target <= 0) return;
      const list = getGoals();
      const obj = { id: editId || genId('gl'), title, target, card, mode, savedAmount, locked, lockBasis, lockAmount };
      if (editId) {
        const idx = list.findIndex(x => x.id === editId);
        if (idx >= 0) list[idx] = obj;
        else list.push(obj);
      } else {
        list.push(obj);
      }
      saveGoals(list);
      document.getElementById('goalEditId').value = '';
      document.getElementById('goalTitle').value = '';
      document.getElementById('goalTarget').value = '';
      const glk = document.getElementById('goalLocked'); if (glk) glk.checked = false;
      const gla = document.getElementById('goalLockAmt'); if (gla) gla.value = '';
      updateGoalLockAmtWrap();
      const gb = document.getElementById('goalSubmitBtn'); if (gb) gb.textContent = '+ افزودن هدف جدید';
      renderGoalsList();
      renderWalletPlanPane();
      renderHome();
      showToast(editId ? 'هدف پس‌انداز ویرایش شد' : 'هدف پس‌انداز اضافه شد');
    }
    function deleteGoal(id) {
      saveGoals(getGoals().filter(x => x.id !== id));
      renderGoalsList();
      renderWalletPlanPane();
      renderHome();
      showToast('هدف حذف شد');
    }

    function getClientNote(clientName) {
      try { const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}'); return m[clientName] || ''; } catch (e) { return ''; }
    }
    function saveCurrentClientNote() {
      const c = state.clients.find(x => x.id === activeClientId);
      if (!c) return;
      try {
        const m = JSON.parse(localStorage.getItem(CNOTES_KEY) || '{}');
        m[c.name] = document.getElementById('cdQuickNote').value;
        localStorage.setItem(CNOTES_KEY, JSON.stringify(m));
        queueCloudExtrasSync('clientNotes', m);
      } catch (e) {}
    }

    function renderNewMonthBanner() {
      const el = document.getElementById('homeNewMonthBanner');
      if (el) el.innerHTML = '';
      return;
      const curM = monthKeyFromDate(todayJalali());
      if (localStorage.getItem('cutkif_new_month_seen') === curM) { el.innerHTML = ''; return; }
      const sc = getSalaryConfig();
      const hasSalary = sc && sc.amount > 0;
      const hasFixed = (state.fixedBills || []).length > 0;
      if (!hasSalary && !hasFixed) { el.innerHTML = ''; return; }
      el.innerHTML =
        '<div class="new-month-banner">' +
          '<div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">شروع ' + escapeHtml(formatMonthLabel(curM)) + '</div>' +
          '<div class="row-sub" style="margin-bottom:8px;">می‌خواهی حقوق ماهانه' + (hasFixed ? ' و هزینه‌های ثابت این ماه' : '') + ' با یک کلیک ثبت شوند؟</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-primary btn-sm" onclick="applyNewMonthOneClick()">ثبت یک‌کلیکی ماه جدید</button>' +
            '<button type="button" class="btn btn-soft btn-sm" onclick="dismissNewMonthBanner()">بعداً</button>' +
          '</div>' +
        '</div>';
    }
    function dismissNewMonthBanner() {
      try { localStorage.setItem('cutkif_new_month_seen', monthKeyFromDate(todayJalali())); } catch (e) {}
      renderNewMonthBanner();
    }
    function applyNewMonthOneClick() {
      const d = todayJalali();
      const sc = getSalaryConfig();
      if (sc && sc.amount > 0) {
        const salTo = resolveActiveCardName(sc.account);
        if (salTo) {
          enqueueOp('addTransaction', {
            id: genId('tx'), date: d, type: 'درآمد', category: 'حقوق ماهانه',
            amount: sc.amount, fromAccount: '', toAccount: salTo, notes: 'حقوق ماهانه'
          }, '');
        }
      }
      if ((state.fixedBills || []).length > 0) applyAllFixedBills();
      dismissNewMonthBanner();
      showToast('حقوق و تنظیمات ماه جدید ثبت شد');
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length;
      if (!m) return n; if (!n) return m;
      const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
      for (let j = 1; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
      return dp[m][n];
    }
    function fuzzyFindName(txt, candidates) {
      const words = normFa(txt).split(/\s+/).filter(w => w.length >= 2);
      for (const c of candidates) {
        if (txt.includes(c)) return c;
        const first = c.split(' ')[0];
        if (first.length >= 3 && txt.includes(first)) return c;
      }
      for (const c of candidates) {
        const first = c.split(' ')[0];
        if (first.length < 3) continue;
        const maxDist = first.length <= 4 ? 1 : 2;
        for (const w of words) {
          if (Math.abs(w.length - first.length) <= maxDist && levenshtein(w, first) <= maxDist) return c;
        }
      }
      return '';
    }
    function getLearnedCatMap() { try { return JSON.parse(localStorage.getItem(VLEARN_KEY) || '{}') || {}; } catch (e) { return {}; } }
    function learnVoiceCategory(noteText, category) {
      const key = (window.JibEngine ? JibEngine.learnKey(normFa(noteText || '')) : normFa(noteText || '').trim().split(/\s+/)[0]);
      if (!key || key.length < 2 || !category) return;
      try {
        const m = getLearnedCatMap();
        m[key] = category;
        localStorage.setItem(VLEARN_KEY, JSON.stringify(m));
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
      } catch (e) {}
    }

    // ==================== v50: ورود تراکنش از پیامک بانک (چسباندن / اشتراک‌گذاری) ====================
    const SMS_SEEN_KEY = 'jib_sms_seen_v1';      // اثرانگشت پیامک‌های ثبت‌شده (ضد تکرار)
    const SMS_MAP_KEY = 'jib_sms_acc_map_v1';    // یادگیری: بانک + ۴ رقم آخر → نام کارت در Jib
    const SMS_DRAFT_KEY = 'jib_sms_draft_v1';    // متن چسبانده‌شده تا بسته‌شدن اپ گم نشود
    let smsItems = [];

    function smsGetJson(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; } catch (e) { return fallback; } }
    function smsSetJson(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
    function getSmsSeen() { const a = smsGetJson(SMS_SEEN_KEY, []); return Array.isArray(a) ? a : []; }
    function getSmsAccMap() { const m = smsGetJson(SMS_MAP_KEY, {}); return (m && typeof m === 'object') ? m : {}; }
    // سرنخ پیامک‌های رمز (مبلغ، کارت مقصد، پذیرنده) تا ۴۸ ساعت نگه داشته می‌شود؛ خود رمز هرگز ذخیره نمی‌شود
    const SMS_HINT_KEY = 'jib_sms_hints_v1';
    function getSmsHints() {
      const a = smsGetJson(SMS_HINT_KEY, []);
      const now = Date.now();
      return (Array.isArray(a) ? a : []).filter(h => h && h.amount > 0 && now - (h.ts || 0) < 48 * 3600 * 1000);
    }
    function addSmsHints(list) {
      if (!list.length) return;
      const all = getSmsHints();
      list.forEach(h => { if (!all.some(x => x.fp === h.fp)) all.push(h); });
      smsSetJson(SMS_HINT_KEY, all.slice(-40));
    }
    // کارمزد مجاز بین مبلغ رمز/واریز و برداشت واقعی: حداکثر ۱٪ و حداکثر ۵۰ هزار تومان
    function smsFeeOk(outAmt, baseAmt) { const d = outAmt - baseAmt; return d >= 0 && d <= Math.min(50000, Math.round(baseAmt * 0.01)); }
    function smsAccountByCardTail(tail) {
      if (!tail) return '';
      const hits = state.accounts.filter(a => !a.archived && toEn(a.cardNumber || '').replace(/\D/g, '').slice(-4) === tail);
      return hits.length === 1 ? hits[0].name : '';
    }

    function openSmsImport(text) {
      const inp = document.getElementById('smsInput');
      if (text) inp.value = text;
      else if (!inp.value) { try { inp.value = localStorage.getItem(SMS_DRAFT_KEY) || ''; } catch (e) {} }
      openSheet('smsImportSheet');
      if (inp.value.trim()) runSmsParse();
      else { smsItems = []; renderSmsResults(); setTimeout(() => inp.focus(), 80); }
    }
    function saveSmsDraft() { try { localStorage.setItem(SMS_DRAFT_KEY, document.getElementById('smsInput').value); } catch (e) {} }
    function clearSmsImport() {
      document.getElementById('smsInput').value = '';
      saveSmsDraft();
      smsItems = [];
      renderSmsResults();
    }
    async function pasteSmsFromClipboard() {
      try {
        const txt = await navigator.clipboard.readText();
        if (!txt || !txt.trim()) return showToast('کلیپ‌بورد خالی است');
        const inp = document.getElementById('smsInput');
        inp.value = inp.value.trim() ? (inp.value.trim() + '\n\n' + txt.trim()) : txt.trim();
        saveSmsDraft();
        runSmsParse();
      } catch (e) {
        showToast('مرورگر اجازه خواندن کلیپ‌بورد را نداد؛ داخل کادر نگه دار و «چسباندن» را بزن');
      }
    }

    // تاریخ بدون سال («?/09/12») → سال جاری؛ اگر ماهش بعد از ماه جاری است یعنی سال قبل
    function smsResolveDate(d) {
      const today = todayJalali();
      if (!d) return today;
      if (d.startsWith('?/')) {
        const tp = today.split('/').map(Number);
        const mo = Number(d.slice(2, 4));
        const y = mo > tp[1] ? tp[0] - 1 : tp[0];
        return y + d.slice(1);
      }
      return normalizeDateStr(d) || today;
    }

    function smsMatchAccount(r) {
      const accs = state.accounts.filter(a => !a.archived);
      const tail = r.cardTail || r.accountTail || '';
      const map = getSmsAccMap();
      let learned = map[r.bankKey + '|' + tail] || (tail ? '' : map[r.bankKey + '|']);
      if (!learned && tail) {
        // پیامک بدون نام بانک (مثل مهر) یا برعکس: فقط با ۴ رقم آخر، اگر یکتا باشد
        const hits = [...new Set(Object.keys(map).filter(k => k.split('|')[1] === tail).map(k => map[k]))];
        if (hits.length === 1) learned = hits[0];
      }
      if (learned && accs.some(a => a.name === learned)) return { name: learned, how: 'یادگرفته' };
      if (r.cardTail) {
        const byCard = accs.filter(a => toEn(a.cardNumber || '').replace(/\D/g, '').slice(-4) === r.cardTail);
        if (byCard.length === 1) return { name: byCard[0].name, how: '۴ رقم آخر کارت' };
      }
      if (r.bankKey) {
        const byBank = accs.filter(a => a.type !== 'باکس بلو' && detectIranBankKey(a.name, a.cardNumber) === r.bankKey);
        if (byBank.length === 1) return { name: byBank[0].name, how: 'نام بانک' };
        if (byBank.length > 1) return { name: byBank[0].name, how: 'چند کارت از این بانک داری؛ بررسی کن', unsure: true };
      }
      return { name: '', how: 'کارت را انتخاب کن', unsure: true };
    }

    function runSmsParse() {
      const raw = document.getElementById('smsInput').value;
      saveSmsDraft();
      if (!raw.trim()) { smsItems = []; renderSmsResults(); return showToast('اول پیامک را بچسبان'); }
      if (typeof JibSms === 'undefined') return showToast('ماژول پیامک بارگذاری نشد؛ صفحه را یک‌بار تازه کن');
      const seen = new Set(getSmsSeen());
      smsItems = JibSms.parseMany(raw).map(r => {
        const acc = r.ok ? smsMatchAccount(r) : { name: '', how: '' };
        const date = smsResolveDate(r.date);
        const isDupSms = seen.has(r.fingerprint);
        const similar = r.ok ? state.transactions.find(t =>
          t.amount === r.amount && t.date === date &&
          (r.type === 'هزینه' ? t.fromAccount === acc.name : t.toAccount === acc.name)) : null;
        // واریزی برابر با بدهی یک کارفرما → پیشنهاد اتصال به همان کارفرما
        let client = '';
        if (r.type === 'درآمد') {
          const exact = state.clients.filter(c => c.balance > 0 && c.balance === r.amount);
          if (exact.length === 1) client = exact[0].name;
        }
        const category = smsGuessCategory(r, client);
        return {
          r: r, include: r.ok && !isDupSms, type: r.type, amount: r.amount, account: acc.name, accHow: acc.how, accUnsure: !!acc.unsure,
          date: date, category: category, client: client, note: r.description || '', dupSms: isDupSms, similar: !!similar,
          pairWith: -1, asTransfer: false, trTo: '', fee: 0, hintText: '', billId: '', asBill: false
        };
      });
      addSmsHints(smsItems.filter(it => it.r.otpHint).map(it => Object.assign({ fp: it.r.fingerprint, ts: Date.now() }, it.r.otpHint)));
      smsPairTransfers();
      smsApplyHints();
      smsMatchBills();
      renderSmsResults();
    }

    // دسته پیشنهادی بر اساس نوع جزئی تراکنش (وام، حقوق، سود…) و متن
    function smsGuessCategory(r, client) {
      if (r.type === 'هزینه') {
        if (r.kind === 'loan' || r.kind === 'fee') return 'قسط و قبض';
        return inferExpenseCategoryFromText(r.description) || 'سایر';
      }
      if (client) return 'درآمد پروژه';
      if (r.kind === 'salary') return 'حقوق ماهانه';
      if (r.kind === 'profit') return 'سود بانکی';
      return 'درآمد متفرقه';
    }

    // یک برداشت و یک واریز هم‌مبلغ در یک روز روی دو کارت خودت → احتمالاً جابه‌جایی بین حساب‌های خودت است، نه خرج و درآمد
    function smsPairTransfers() {
      smsItems.forEach((a, i) => {
        if (!a.r.ok || a.type !== 'هزینه' || a.pairWith >= 0) return;
        const j = smsItems.findIndex((b, k) => k !== i && b.r.ok && b.type === 'درآمد' && b.pairWith < 0 && !b.client &&
          smsFeeOk(a.amount, b.amount) && b.date === a.date && (!a.account || !b.account || a.account !== b.account));
        if (j < 0) return;
        a.pairWith = j; smsItems[j].pairWith = i;
        a.asTransfer = smsItems[j].asTransfer = true;
        a.fee = a.amount - smsItems[j].amount;
      });
    }

    // برداشتی که قبلش پیامک رمز آمده: «انتقال به کارت خودت» → انتقال، «خرید از فلان‌جا» → توضیح و دسته
    function smsApplyHints() {
      const hints = getSmsHints();
      smsItems.forEach(it => {
        if (!it.r.ok || it.type !== 'هزینه' || it.pairWith >= 0) return;
        const cands = hints.filter(h => smsFeeOk(it.amount, h.amount)).sort((x, y) => (it.amount - x.amount) - (it.amount - y.amount));
        const h = cands[0];
        if (!h) return;
        if (h.kind === 'transfer') {
          const own = smsAccountByCardTail(h.toCardTail);
          if (own && own !== it.account) {
            it.asTransfer = true; it.trTo = own; it.fee = it.amount - h.amount;
            it.hintText = 'طبق پیامک رمز: انتقال به کارت ' + toFa(h.toCardTail) + ' (' + own + ')';
          } else if (h.toCardTail) {
            it.hintText = 'طبق پیامک رمز: انتقال به کارت ' + toFa(h.toCardTail);
            if (!it.note) it.note = 'انتقال به کارت ' + h.toCardTail;
            if (it.amount - h.amount > 0) it.fee = it.amount - h.amount;
          }
        } else if (h.kind === 'purchase' && h.merchant) {
          it.hintText = 'طبق پیامک رمز: خرید از ' + h.merchant;
          if (!it.note) it.note = h.merchant;
          if (it.category === 'سایر') it.category = inferExpenseCategoryFromText(h.merchant) || 'سایر';
          if (it.amount - h.amount > 0) it.fee = it.amount - h.amount;
        }
      });
    }

    // برداشتی که با قسط پرداخت‌نشده جور است (مبلغ برابر یا با کارمزد کم، روی همان کارت) → همان تراکنش، قسط را پرداخت‌شده می‌کند
    function smsMatchBills() {
      const used = new Set();
      smsItems.forEach(it => {
        if (!it.r.ok || it.type !== 'هزینه' || it.asTransfer) return;
        const b = getLockedBills().find(x => !used.has(x.id) && billUnpaidMonths(x).length && smsFeeOk(it.amount, Number(x.amount) || 0) && (!it.account || !x.card || x.card === it.account));
        if (!b) return;
        used.add(b.id);
        it.billId = b.id; it.asBill = true;
        it.category = 'قسط و قبض';
        if (!it.note || it.r.kind !== 'loan') it.note = b.title;
        if (!it.account && b.card) { it.account = b.card; it.accHow = 'کارت قسط'; it.accUnsure = false; }
      });
    }
    function smsToggleBill(i, on) { const it = smsItems[i]; if (it) { it.asBill = !!on; renderSmsResults(); } }

    function smsToggleTransfer(i, on) {
      const a = smsItems[i];
      if (!a) return;
      if (a.pairWith < 0) { if (a.trTo) a.asTransfer = !!on; renderSmsResults(); return; }
      a.asTransfer = smsItems[a.pairWith].asTransfer = !!on;
      renderSmsResults();
    }

    function smsSetField(idx, field, val) {
      const it = smsItems[idx];
      if (!it) return;
      if (field === 'amount') {
        it.amount = parseNum(val);
        // کارمزد جفت انتقال = برداشت − واریز (هرگز منفی)
        if (it.asTransfer && it.pairWith >= 0 && smsItems[it.pairWith]) {
          const o = smsItems[it.pairWith];
          const outIt = it.type === 'هزینه' ? it : o, inIt = it.type === 'هزینه' ? o : it;
          outIt.fee = Math.max(0, (outIt.amount || 0) - (inIt.amount || 0));
          inIt.fee = 0;
        }
      }
      else if (field === 'include') it.include = !!val;
      else if (field === 'type') {
        it.type = val;
        it.client = '';
        it.category = smsGuessCategory(Object.assign({}, it.r, { type: val, description: it.note }), '');
        if (it.pairWith >= 0) { const o = smsItems[it.pairWith]; if (o) { o.pairWith = -1; o.asTransfer = false; } it.pairWith = -1; it.asTransfer = false; }
        renderSmsResults();
        return;
      } else if (field === 'client') {
        it.client = val;
        if (val) it.category = 'درآمد پروژه';
        renderSmsResults();
        return;
      } else if (field === 'account') { it.account = val; it.accUnsure = false; it.accHow = 'انتخاب دستی'; renderSmsResults(); return; }
      else it[field] = val;
      updateSmsCommitBtn();
    }

    function updateSmsCommitBtn() {
      const n = smsItems.filter(it => it.include && it.r.ok).length;
      const btn = document.getElementById('smsCommitBtn');
      btn.style.display = smsItems.some(it => it.r.ok) ? 'block' : 'none';
      btn.textContent = n ? ('ثبت ' + toFa(n) + ' تراکنش انتخاب‌شده') : 'موردی انتخاب نشده';
      btn.disabled = !n;
    }

    function renderSmsResults() {
      const box = document.getElementById('smsResults');
      const sum = document.getElementById('smsSummary');
      if (!smsItems.length) { box.innerHTML = ''; sum.style.display = 'none'; updateSmsCommitBtn(); return; }
      const okN = smsItems.filter(it => it.r.ok).length;
      const otpN = smsItems.filter(it => it.r.ignored === 'otp').length;
      sum.style.display = 'block';
      sum.textContent = toFa(smsItems.length) + ' پیامک، ' + toFa(okN) + ' تراکنش شناسایی شد' + (otpN ? '، ' + toFa(otpN) + ' پیامک رمز نادیده گرفته شد' : '');

      const accs = state.accounts.filter(a => !a.archived);
      box.innerHTML = smsItems.map((it, i) => {
        const r = it.r;
        if (!r.ok) {
          if (r.ignored === 'balance-only') {
            const m = smsMatchAccount(r);
            const acc = m.name ? state.accounts.find(a => a.name === m.name) : null;
            const diff = acc ? r.balance - acc.currentBalance : 0;
            return '<div class="row-card sms-card sms-bad">' +
              '<div class="row-sub" style="font-weight:700;">' + escapeHtml((r.bankName || 'بانک') + '، فقط اعلام مانده') + '</div>' +
              '<div class="row-sub" style="margin-top:4px;color:' + (!acc ? 'var(--muted)' : (diff === 0 ? 'var(--success)' : 'var(--warn)')) + ';">' +
                'مانده طبق پیامک: ' + maskAmt(fmtSigned(r.balance)) +
                (acc ? '، ' + escapeHtml(acc.name) + ' در جیب: ' + maskAmt(fmtSigned(acc.currentBalance)) + (diff === 0 ? ' ' : ' (اختلاف ' + maskAmt(fmtSigned(diff)) + ')') : '، کارت این بانک پیدا نشد') +
              '</div>' +
              '<details class="sms-details"><summary>متن پیامک</summary><div class="sms-raw">' + escapeHtml(r.raw) + '</div></details>' +
            '</div>';
          }
          const why = r.ignored === 'otp' ? ((r.reasons[0] || 'پیامک رمز/کد تایید') + ' — نادیده گرفته شد') : (r.reasons.join('، ') || 'قابل تشخیص نبود');
          return '<div class="row-card sms-card sms-bad">' +
            '<div class="row-sub" style="font-weight:700;color:' + (r.ignored === 'otp' ? 'var(--muted)' : 'var(--warn)') + ';">' + escapeHtml(why) + '</div>' +
            '<div class="sms-raw">' + escapeHtml(r.raw) + '</div>' +
          '</div>';
        }
        const isExp = it.type === 'هزینه';
        const accOpts = '<option value="">— انتخاب کارت —</option>' + accs.map(a => '<option value="' + escapeHtml(a.name) + '"' + (a.name === it.account ? ' selected' : '') + '>' + escapeHtml(a.name) + '</option>').join('');
        const cats = isExp ? getExpenseCats() : getIncomeCats();
        const catOpts = cats.map(c => '<option value="' + escapeHtml(c) + '"' + (c === it.category ? ' selected' : '') + '>' + escapeHtml(c) + '</option>').join('');
        const clientOpts = '<option value="">درآمد عادی (بدون کارفرما)</option>' + state.clients.map(c =>
          '<option value="' + escapeHtml(c.name) + '"' + (c.name === it.client ? ' selected' : '') + '>' + escapeHtml(c.name) + (c.balance > 0 ? ' — بدهی ' + fmt(c.balance) : '') + '</option>').join('');

        const pair = it.pairWith >= 0 ? smsItems[it.pairWith] : null;
        const isTrHalf = !!(pair && it.asTransfer);
        let trHtml = '';
        if (!pair && it.trTo) {
          trHtml = '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--primary);">' +
            '<input type="checkbox" ' + (it.asTransfer ? 'checked' : '') + ' onchange="smsToggleTransfer(' + i + ', this.checked)" />' +
            '<span>جابه‌جایی بین حساب‌های خودم (' + escapeHtml(it.account || '؟') + ' به ' + escapeHtml(it.trTo) + ')</span></label>';
        }
        if (pair) {
          const fromN = isExp ? it.account : pair.account, toN = isExp ? pair.account : it.account;
          trHtml = '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--primary);">' +
            '<input type="checkbox" ' + (it.asTransfer ? 'checked' : '') + ' onchange="smsToggleTransfer(' + i + ', this.checked)" />' +
            '<span>جابه‌جایی بین حساب‌های خودم' + (it.asTransfer ? ' (' + escapeHtml(fromN || '؟') + ' به ' + escapeHtml(toN || '؟') + ')' : '') + ' — با پیامک ' + toFa(it.pairWith + 1) + '</span></label>';
        }
        const billObj = it.billId ? getLockedBills().find(x => x.id === it.billId) : null;
        const billHtml = billObj ? '<label class="sms-inc" style="margin-top:6px;font-size:12px;color:var(--success);">' +
            '<input type="checkbox" ' + (it.asBill ? 'checked' : '') + ' onchange="smsToggleBill(' + i + ', this.checked)" />' +
            '<span>پرداخت قسط «' + escapeHtml(billObj.title) + '» (' + billDueTag(billDueInfo(billObj)) + ')</span></label>' : '';
        const infoHtml = billHtml + (it.hintText ? '<div class="row-sub" style="margin-top:4px;">نکته: ' + escapeHtml(it.hintText) + '</div>' : '') +
          (it.fee > 0 && isExp && it.asTransfer ? '<div class="row-sub" style="margin-top:2px;">کارمزد ' + maskAmt(fmt(it.fee)) + ' جدا ثبت می‌شود</div>' : '');
        const warns = [];
        if (it.dupSms) warns.push('این پیامک قبلاً ثبت شده است');
        else if (it.similar) warns.push('تراکنشی با همین مبلغ و تاریخ روی این کارت داری؛ شاید تکراری باشد');
        if (it.accUnsure) warns.push(it.accHow);
        r.reasons.forEach(x => warns.push(x));

        let balHtml = '';
        if (r.balance !== null && it.account) {
          const acc = state.accounts.find(a => a.name === it.account);
          if (acc) {
            const after = acc.currentBalance + (isExp ? -it.amount : it.amount);
            const diff = r.balance - after;
            balHtml = '<div class="row-sub" style="margin-top:4px;color:' + (diff === 0 ? 'var(--success)' : 'var(--warn)') + ';">' +
              'مانده طبق پیامک: ' + maskAmt(fmtSigned(r.balance)) + '، در جیب بعد از ثبت: ' + maskAmt(fmtSigned(after)) +
              (diff === 0 ? ' ' : ' (اختلاف ' + maskAmt(fmtSigned(diff)) + ')') + '</div>';
          }
        }

        return '<div class="row-card sms-card' + (it.include ? '' : ' sms-off') + '">' +
          '<div class="row-top" style="align-items:center;">' +
            '<label class="sms-inc"><input type="checkbox" ' + (it.include ? 'checked' : '') + ' onchange="smsSetField(' + i + ',\'include\',this.checked); this.closest(\'.sms-card\').classList.toggle(\'sms-off\', !this.checked)" />' +
              '<span>' + escapeHtml(r.bankName || 'بانک نامشخص') + (r.cardTail ? '، کارت ' + toFa(r.cardTail) : (r.accountTail ? '، حساب ' + toFa(r.accountTail) : '')) + '</span></label>' +
            '<div class="pills sms-type">' +
              '<button type="button" class="pill' + (isExp ? ' active' : '') + '" onclick="smsSetField(' + i + ',\'type\',\'هزینه\')">خرج</button>' +
              '<button type="button" class="pill' + (!isExp ? ' active' : '') + '" onclick="smsSetField(' + i + ',\'type\',\'درآمد\')">واریز</button>' +
            '</div>' +
          '</div>' +
          '<div class="two-col" style="margin-top:8px;">' +
            '<input type="text" inputmode="numeric" class="input" dir="ltr" value="' + (it.amount ? it.amount.toLocaleString('en-US') : '') + '" oninput="formatMoneyInput(this); smsSetField(' + i + ',\'amount\',this.value)" />' +
            '<input type="text" class="input" dir="ltr" value="' + escapeHtml(it.date) + '" onchange="smsSetField(' + i + ',\'date\',this.value)" />' +
          '</div>' +
          '<div class="two-col" style="margin-top:6px;">' +
            '<select onchange="smsSetField(' + i + ',\'account\',this.value)">' + accOpts + '</select>' +
            (isTrHalf ? '<div class="row-sub" style="align-self:center;">انتقال (بدون دسته)</div>'
              : (isExp || !it.client ? '<select onchange="smsSetField(' + i + ',\'category\',this.value)">' + catOpts + '</select>' : '<div class="row-sub" style="align-self:center;">ثبت به‌عنوان دریافتی کارفرما</div>')) +
          '</div>' +
          (!isExp && !isTrHalf ? '<select style="margin-top:6px;" onchange="smsSetField(' + i + ',\'client\',this.value)">' + clientOpts + '</select>' : '') +
          trHtml + infoHtml +
          '<input type="text" class="input" style="margin-top:6px;" placeholder="توضیح (اختیاری)" value="' + escapeHtml(it.note) + '" oninput="smsSetField(' + i + ',\'note\',this.value)" />' +
          balHtml +
          (warns.length ? '<div class="row-sub" style="margin-top:4px;color:var(--warn);display:flex;align-items:center;gap:4px;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' + warns.map(escapeHtml).join('، ') + '</div>' : '') +
          (typeof renderSmsRecurringBadge === 'function' ? renderSmsRecurringBadge(it, i) : '') +
          '<details class="sms-details"><summary>متن پیامک</summary><div class="sms-raw">' + escapeHtml(r.raw) + '</div></details>' +
        '</div>';
      }).join('');
      updateSmsCommitBtn();
    }

    function commitSmsItems() {
      const chosen = smsItems.filter(it => it.include && it.r.ok);
      if (!chosen.length) return showToast('موردی برای ثبت انتخاب نشده');
      const bad = chosen.find(it => !it.account || !(it.amount > 0) || !normalizeDateStr(it.date));
      if (bad) return showToast('برای همه موارد انتخاب‌شده کارت، مبلغ و تاریخ معتبر لازم است');
      // جفت انتقال (هر دو سمت): طرف مقابل باید تیک داشته باشد و کارتش فرق کند. انتقال تک‌پیامکی (trTo) جفت ندارد.
      const badTr = chosen.find(it => it.asTransfer && it.pairWith >= 0 && (!smsItems[it.pairWith] || !smsItems[it.pairWith].include || smsItems[it.pairWith].account === it.account));
      if (chosen.some(it => it.asTransfer && it.trTo && it.pairWith < 0 && it.trTo === it.account)) return showToast('کارت مبدأ و مقصد انتقال نباید یکی باشد');
      if (badTr) return showToast('برای انتقال، هر دو پیامک باید تیک داشته باشند و کارت مبدأ و مقصد فرق کنند');

      const seen = getSmsSeen();
      const map = getSmsAccMap();
      chosen.forEach(it => {
        const date = normalizeDateStr(it.date);
        const note = (it.note || '').trim();
        const pair = it.asTransfer ? smsItems[it.pairWith] : null;
        if (pair && it.type === 'درآمد' && pair.include) {
          // نیمه واریز انتقال: تراکنش را نیمه برداشت ثبت می‌کند
        } else if (pair || (it.asTransfer && it.trTo)) {
          const toName = pair ? pair.account : it.trTo;
          const toObj = state.accounts.find(a => a.name === toName);
          const fee = it.fee > 0 ? Math.min(it.fee, Math.max(0, it.amount - 1)) : 0;
          enqueueOp('addTransaction', {
            id: genId('tx'), date: date, type: 'انتقال', category: (toObj && toObj.type === 'باکس بلو') ? 'انتقال به باکس' : 'کارت به کارت',
            fromAccount: it.account, toAccount: toName, client: '', amount: it.amount - fee, notes: note || 'انتقال (از پیامک بانک)'
          });
          if (fee) enqueueOp('addTransaction', {
            id: genId('tx'), date: date, type: 'هزینه', category: 'سایر', fromAccount: it.account, toAccount: '', client: '', amount: fee, notes: 'کارمزد انتقال'
          });
        } else if (it.type === 'درآمد' && it.client) {
          enqueueOp('addPayment', {
            id: genId('py'), client: it.client, toAccount: it.account, linkedTxId: genId('tx'),
            date: date, method: 'پیامک بانک', amount: it.amount, notes: note || ('واریزی از ' + it.client)
          });
        } else {
          const id = genId('tx');
          enqueueOp('addTransaction', {
            id: id, date: date, type: it.type, category: it.category,
            fromAccount: it.type === 'هزینه' ? it.account : '', toAccount: it.type === 'درآمد' ? it.account : '',
            client: '', amount: it.amount, notes: note || (it.r.bankName ? 'پیامک ' + it.r.bankName : 'از پیامک بانک')
          });
          setLastTrackedTxId(id);
          if (it.type === 'هزینه' && note) learnVoiceCategory(note, it.category);
          if (it.asBill && it.billId) {
            // ماهِ تاریخ پیامک، اگر برای این قسط پرداخت‌نشده است
            const smsYm = monthKeyFromDate(date);
            const billObj = getLockedBills().find(x => x.id === it.billId);
            const targetYm = (billObj && smsYm && !isBillPaid(billObj, smsYm) && billUnpaidMonths(billObj).includes(smsYm)) ? smsYm : '';
            payLockedBill(it.billId, { txId: id, ym: targetYm });
          }
        }
        seen.push(it.r.fingerprint);
        const tail = it.r.cardTail || it.r.accountTail || '';
        if (it.r.bankKey) map[it.r.bankKey + '|' + tail] = it.account;
      });
      smsSetJson(SMS_SEEN_KEY, seen.slice(-600));
      smsSetJson(SMS_MAP_KEY, map);
      const trN = chosen.filter(it => it.asTransfer && it.type === 'درآمد' && it.pairWith >= 0 && smsItems[it.pairWith] && smsItems[it.pairWith].include).length;
      showToast(toFa(chosen.length - trN) + ' تراکنش از پیامک ثبت شد');
      clearSmsImport();
      closeSheet('smsImportSheet');
    }

    // ==================== v55: هسته مدل درآمد و برچسب‌ها (پیش از اولین رندر لازم است) ====================
    const INCOME_MODEL_KEY = 'cutkif_income_model_v1';
    const SESSION_LIAB_KEY = 'cutkif_session_liab_v1';
    const MODEL_PRESETS = {
      project: { org: 'کارفرما', item: 'کار', orgsTitle: 'کارفرماها و پروژه‌ها', itemsTitle: 'کارها', tasksTitle: 'کارها و یادآورها', navTasks: 'کارها' },
      session: { org: 'مجموعه', item: 'جلسه', orgsTitle: 'مجموعه‌ها', itemsTitle: 'جلسه‌ها', tasksTitle: 'جلسه‌ها و یادآورها', navTasks: 'جلسه‌ها' },
      finance: { org: 'کارفرما', item: 'کار', orgsTitle: 'کارفرماها', itemsTitle: 'کارها', tasksTitle: 'یادآورها', navTasks: 'یادآورها' }
    };
    let __incomeModelCache = null;
    function getIncomeModel() {
      if (__incomeModelCache) return __incomeModelCache;
      let m = null;
      try { m = JSON.parse(localStorage.getItem(INCOME_MODEL_KEY) || 'null'); } catch (e) { m = null; }
      if (!m || typeof m !== 'object') m = {};
      __incomeModelCache = {
        kind: MODEL_PRESETS[m.kind] ? m.kind : 'project',
        orgName: normFa(String(m.orgName || '')).slice(0, 20),
        itemName: normFa(String(m.itemName || '')).slice(0, 20)
      };
      return __incomeModelCache;
    }
    function L(k) {
      const m = getIncomeModel();
      const p = MODEL_PRESETS[m.kind];
      const org = m.orgName || p.org, item = m.itemName || p.item, ZW = '\u200c';
      if (k === 'org') return org;
      if (k === 'orgs') return org + ZW + 'ها';
      if (k === 'item') return item;
      if (k === 'items') return item + ZW + 'ها';
      if (k === 'orgsTitle') return m.orgName ? org + ZW + 'ها' : p.orgsTitle;
      if (k === 'itemsTitle') return m.itemName ? item + ZW + 'ها' : p.itemsTitle;
      if (k === 'tasksTitle') return m.kind === 'finance' ? p.tasksTitle : (m.itemName ? item + ZW + 'ها و یادآورها' : p.tasksTitle);
      if (k === 'navTasks') return m.kind === 'finance' ? p.navTasks : (m.itemName ? item + ZW + 'ها' : p.navTasks);
      return k;
    }
    // سهم مجموعه از پرداخت‌های مستقیم مشتری: { paymentId: مبلغ }  (این بخش درآمد تو نیست)
    function getSessionLiab() {
      try { const o = JSON.parse(localStorage.getItem(SESSION_LIAB_KEY) || '{}'); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; }
    }
    function applyModelUI() {
      const kind = getIncomeModel().kind;
      const b = document.body;
      if (b) ['project', 'session', 'finance'].forEach(k => b.classList.toggle('model-' + k, k === kind));
      document.querySelectorAll('[data-lbl]').forEach(el => {
        el.textContent = el.getAttribute('data-lbl').replace(/\{(\w+)\}/g, (_, k) => L(k));
      });
    }
    applyModelUI();

    // ==================== v76+ قابلیت‌های منتخب (تعطیلات، مرور، رنگ دسته و تأکید) ====================
    const ACCENT_KEY = 'cutkif_accent_v1';
    const ACCENT_PRESETS = {
      navy:      { label: 'کبالت جیب', primary: '',        soft: '',                        glow: '' },
      lapis:     { label: 'لاجورد',       primary: '#3B82F6', soft: 'rgba(59, 130, 246, 0.16)', glow: 'rgba(59, 130, 246, 0.34)' },
      turquoise: { label: 'فیروزه',       primary: '#14B8A6', soft: 'rgba(20, 184, 166, 0.16)', glow: 'rgba(20, 184, 166, 0.34)' },
      pistachio: { label: 'پسته',         primary: '#22C55E', soft: 'rgba(34, 197, 94, 0.16)',  glow: 'rgba(34, 197, 94, 0.34)' },
      saffron:   { label: 'زعفران',       primary: '#F59E0B', soft: 'rgba(245, 158, 11, 0.16)', glow: 'rgba(245, 158, 11, 0.34)' },
      ruby:      { label: 'یاقوت',        primary: '#F43F5E', soft: 'rgba(244, 63, 94, 0.16)',  glow: 'rgba(244, 63, 94, 0.34)' }
    };
    function getAccentColor() {
      try {
        const k = localStorage.getItem(ACCENT_KEY) || 'navy';
        return ACCENT_PRESETS[k] ? k : 'navy';
      } catch (e) { return 'navy'; }
    }
    function syncAccentColorUI() {
      const cur = getAccentColor();
      document.querySelectorAll('#accentColorGrid .accent-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.accent === cur);
      });
    }
    function applyAccentColor(key, notify) {
      const k = ACCENT_PRESETS[key] ? key : 'navy';
      const p = ACCENT_PRESETS[k];
      try { localStorage.setItem(ACCENT_KEY, k); } catch (e) {}
      const root = document.documentElement;
      if (k === 'navy') {
        root.style.removeProperty('--primary');
        root.style.removeProperty('--primary-soft');
        root.style.removeProperty('--primary-glow');
      } else {
        root.style.setProperty('--primary', p.primary);
        root.style.setProperty('--primary-soft', p.soft);
        root.style.setProperty('--primary-glow', p.glow);
      }
      syncAccentColorUI();
      if (notify) {
        queueCloudExtrasSync('appExtras', getAppExtrasObj());
        showToast('رنگ تأکیدی «' + p.label + '» اعمال شد');
      }
    }
    if (typeof document !== 'undefined') applyAccentColor(getAccentColor(), false);

    // رنگ اختصاصی هر دسته‌بندی
    const DEFAULT_CAT_COLORS = {
      'خوراک': '#F59E0B',
      'خوراک و کافه': '#F59E0B',
      'حمل‌ونقل': '#38BDF8',
      'تجهیزات و کار': '#5B7CFF',
      'اجاره و قبض': '#FB7185',
      'قسط و قبض': '#F43F5E',
      'خرید و پوشاک': '#A78BFA',
      'سلامت': '#34D399',
      'درمان و دارو': '#34D399',
      'تفریح': '#F472B6',
      'آموزش': '#60A5FA',
      'قرض و دنگ': '#FB923C',
      'حقوق ماهانه': '#22C55E',
      'درآمد کارفرما': '#37C3D8',
      'پروژه': '#37C3D8',
      'سایر': '#94A3B8'
    };
    const CAT_FALLBACK_PALETTE = ['#5B7CFF', '#37C3D8', '#F59E0B', '#34D399', '#A78BFA', '#FB7185', '#38BDF8', '#FB923C'];
    function getCatColor(cat) {
      const c = String(cat || '').trim();
      if (!c) return '#94A3B8';
      if (DEFAULT_CAT_COLORS[c]) return DEFAULT_CAT_COLORS[c];
      let h = 0;
      for (let i = 0; i < c.length; i++) h = ((h * 31) + c.charCodeAt(i)) >>> 0;
      return CAT_FALLBACK_PALETTE[h % CAT_FALLBACK_PALETTE.length];
    }

    // انتخاب کارفرما در فرم هزینه (سود خالص پروژه)
    function populateTxClientSelect(selectedName) {
      const sel = document.getElementById('txClient');
      if (!sel) return;
      const clients = (state.clients || []).slice().sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'fa'));
      sel.innerHTML = '<option value="">— هزینه شخصی (بدون پروژه) —</option>' +
        clients.map(c => '<option value="' + escapeHtml(c.name) + '"' + (c.name === selectedName ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>').join('');
      if (selectedName) sel.value = selectedName;
    }
    function openClientProjectExpense(clientName) {
      closeSheet('clientDetailSheet');
      openActionForm('tx');
      setTxType('هزینه');
      populateTxClientSelect(clientName);
      const cw = document.getElementById('txClientWrap');
      if (cw) cw.style.display = '';
      const catEl = document.getElementById('txCategory');
      if (catEl && getExpenseCats().includes('تجهیزات و کار')) setTxType('هزینه', 'تجهیزات و کار');
    }

    // تقویم تعطیلات رسمی ایران (شمسی ثابت + قمری ۱۴۰۴ تا ۱۴۰۶ + جمعه‌ها)
    const IRAN_SOLAR_HOLIDAYS = {
      '01/01': 'عید نوروز', '01/02': 'عید نوروز', '01/03': 'عید نوروز', '01/04': 'عید نوروز',
      '01/12': 'روز جمهوری اسلامی', '01/13': 'روز طبیعت',
      '03/14': 'رحلت امام خمینی', '03/15': 'قیام ۱۵ خرداد',
      '11/22': 'پیروزی انقلاب اسلامی', '12/29': 'ملی شدن صنعت نفت'
    };
    const IRAN_LUNAR_HOLIDAYS = {
      '1404/01/11': 'عید فطر', '1404/01/12': 'تعطیل عید فطر', '1404/02/04': 'شهادت امام صادق',
      '1404/03/16': 'عید قربان', '1404/03/24': 'عید غدیر', '1404/04/14': 'تاسوعا',
      '1404/04/15': 'عاشورا', '1404/05/23': 'اربعین', '1404/05/31': 'رحلت پیامبر',
      '1404/06/02': 'شهادت امام رضا', '1404/06/10': 'شهادت امام حسن عسکری', '1404/06/19': 'ولادت پیامبر و امام صادق',
      '1404/09/03': 'شهادت حضرت زهرا', '1404/10/13': 'ولادت امام علی', '1404/10/27': 'مبعث پیامبر',
      '1404/11/15': 'نیمه شعبان', '1404/12/20': 'شهادت امام علی',
      '1405/01/01': 'عید فطر و نوروز', '1405/01/24': 'شهادت امام صادق',
      '1405/03/06': 'عید قربان', '1405/03/14': 'عید غدیر و رحلت امام', '1405/04/04': 'تاسوعا',
      '1405/04/05': 'عاشورا', '1405/05/13': 'اربعین', '1405/05/21': 'رحلت پیامبر',
      '1405/05/22': 'شهادت امام رضا', '1405/05/30': 'شهادت امام حسن عسکری', '1405/06/08': 'ولادت پیامبر و امام صادق',
      '1405/08/22': 'شهادت حضرت زهرا', '1405/10/02': 'ولادت امام علی', '1405/10/16': 'مبعث پیامبر',
      '1405/11/04': 'نیمه شعبان', '1405/12/09': 'شهادت امام علی', '1405/12/19': 'عید فطر', '1405/12/20': 'تعطیل عید فطر',
      '1406/01/13': 'شهادت امام صادق و روز طبیعت', '1406/02/26': 'عید قربان', '1406/03/04': 'عید غدیر',
      '1406/03/24': 'تاسوعا', '1406/03/25': 'عاشورا', '1406/05/02': 'اربعین',
      '1406/05/10': 'رحلت پیامبر', '1406/05/12': 'شهادت امام رضا', '1406/05/28': 'ولادت پیامبر و امام صادق',
      '1406/08/12': 'شهادت حضرت زهرا', '1406/09/22': 'ولادت امام علی', '1406/10/06': 'مبعث پیامبر',
      '1406/10/24': 'نیمه شعبان', '1406/11/28': 'شهادت امام علی', '1406/12/08': 'عید فطر', '1406/12/09': 'تعطیل عید فطر'
    };
    function getIranHoliday(jy, jm, jd) {
      const mm = String(jm).padStart(2, '0');
      const dd = String(jd).padStart(2, '0');
      const full = String(jy) + '/' + mm + '/' + dd;
      if (IRAN_LUNAR_HOLIDAYS[full]) return IRAN_LUNAR_HOLIDAYS[full];
      const md = mm + '/' + dd;
      if (IRAN_SOLAR_HOLIDAYS[md]) return IRAN_SOLAR_HOLIDAYS[md];
      const g = jalaliToGregorian(jy, jm, jd);
      if (g && new Date(g[0], g[1] - 1, g[2]).getDay() === 5) return 'جمعه';
      return '';
    }
    function isIranHoliday(jalaliStr) {
      const p = parseJalaliParts(jalaliStr);
      if (!p) return false;
      return !!getIranHoliday(p[0], p[1], p[2]);
    }

    // مرور آخر هفته و ماه + انتقال کارهای مانده به هفته بعد
    let __reviewMode = 'week';
    function openReviewSheet(mode) {
      __reviewMode = (mode === 'month') ? 'month' : 'week';
      renderReviewSheet();
      openSheet('reviewSheet');
    }
    function setReviewMode(mode) {
      __reviewMode = (mode === 'month') ? 'month' : 'week';
      renderReviewSheet();
    }
    function computeReviewMetrics(mode) {
      const today = todayJalali();
      const tp = parseJalaliParts(today) || [1405, 1, 1];
      const start = mode === 'month'
        ? (tp[0] + '/' + String(tp[1]).padStart(2, '0') + '/01')
        : shiftJalaliDate(today, -6);
      const txs = (state.transactions || []).filter(t => {
        const dt = normalizeDateStr(t.date);
        return dt && dt >= start && dt <= today;
      });
      const inc = realIncomeOf(txs);
      const exp = netExpenseOf(txs);
      const net = inc - exp;

      // دسته‌بندی بیشترین خرج
      const byCat = {};
      txs.filter(t => t.type === 'هزینه' && t.category !== 'قرض و دنگ').forEach(t => {
        const k = t.category || 'سایر';
        byCat[k] = (byCat[k] || 0) + Math.max(0, (Number(t.amount) || 0) - companyCoveredAmount(t));
      });
      let topCat = '', topCatAmt = 0;
      Object.keys(byCat).forEach(k => { if (byCat[k] > topCatAmt) { topCat = k; topCatAmt = byCat[k]; } });

      // مقایسه با سهمیه
      const da = computeDailyAllowance();
      const spanDays = mode === 'month' ? tp[2] : 7;
      const expectedQuota = da.daily > 0 ? da.daily * spanDays : 0;
      const paceDelta = expectedQuota > 0 ? (exp - expectedQuota) : 0;

      // کارها
      const works = state.workItems || [];
      const delivered = works.filter(w => {
        const dt = normalizeDateStr(w.date);
        return isWorkDone(w) && dt && dt >= start && dt <= today;
      });
      const overdue = works.filter(w => {
        if (isWorkDone(w) || isWorkCanceled(w) || !w.dueDate) return false;
        const dd = normalizeDateStr(w.dueDate);
        return dd && dd < today;
      });
      return { start, today, inc, exp, net, topCat, topCatAmt, expectedQuota, paceDelta, deliveredCount: delivered.length, overdueWorks: overdue };
    }
    function renderReviewSheet() {
      document.querySelectorAll('#reviewModePills .pill').forEach(p => {
        p.classList.toggle('active', p.dataset.mode === __reviewMode);
      });
      const box = document.getElementById('reviewSheetBody');
      if (!box) return;
      const m = computeReviewMetrics(__reviewMode);
      const isFin = document.body.classList.contains('model-finance');
      const periodLbl = __reviewMode === 'month' ? 'این ماه' : 'این هفته';
      let paceText = 'هنوز خرجی در ' + periodLbl + ' ثبت نشده است.';
      if (m.exp > 0) {
        if (m.expectedQuota > 0) {
          paceText = m.paceDelta > 0
            ? ('در ' + periodLbl + ' حدود ' + maskAmt(fmtCompact(m.paceDelta)) + ' تومان بیشتر از سهمیه خرج کردی.')
            : ('عالی! در ' + periodLbl + ' حدود ' + maskAmt(fmtCompact(Math.abs(m.paceDelta))) + ' تومان کمتر از سهمیه خرج کردی.');
        } else {
          paceText = 'کل هزینه ' + periodLbl + ' برابر ' + maskAmt(fmtCompact(m.exp)) + ' تومان بوده است.';
        }
      }
      box.innerHTML =
        '<div class="row-sub" style="margin-bottom:10px;">بازه: ' + toFa(m.start) + ' تا ' + toFa(m.today) + '</div>' +
        '<div class="review-grid">' +
          '<div class="review-kpi"><span>درآمد</span><strong style="color:var(--success);">' + maskAmt(fmtCompact(m.inc)) + '</strong></div>' +
          '<div class="review-kpi"><span>هزینه</span><strong style="color:var(--danger);">' + maskAmt(fmtCompact(m.exp)) + '</strong></div>' +
          '<div class="review-kpi"><span>تراز خالص</span><strong style="color:' + (m.net >= 0 ? 'var(--primary)' : 'var(--danger)') + ';">' + maskAmt(fmtSigned(m.net)) + '</strong></div>' +
        '</div>' +
        '<div class="set-card" style="margin-top:10px;">' +
          '<div class="set-row"><span class="row-sub">تحلیل ریتم خرج</span><span style="font-size:12px;font-weight:700;text-align:left;">' + paceText + '</span></div>' +
          (m.topCat ? '<div class="set-row"><span class="row-sub">بیشترین خرج</span><strong style="font-size:12.5px;"><span class="cat-dot" style="background:' + getCatColor(m.topCat) + ';"></span>' + escapeHtml(m.topCat) + ' (' + maskAmt(fmtCompact(m.topCatAmt)) + ')</strong></div>' : '') +
          (!isFin ? '<div class="set-row"><span class="row-sub">کارهای تحویل‌شده</span><strong>' + toFa(m.deliveredCount) + ' مورد</strong></div>' : '') +
          (!isFin ? '<div class="set-row"><span class="row-sub">کارهای عقب‌افتاده</span><strong style="color:' + (m.overdueWorks.length ? 'var(--warn)' : 'var(--success)') + ';">' + toFa(m.overdueWorks.length) + ' مورد</strong></div>' : '') +
        '</div>' +
        (!isFin && m.overdueWorks.length > 0
          ? '<button type="button" class="btn btn-primary" style="margin-top:12px;" onclick="rolloverOverdueWorksToNextWeek()">انتقال ' + toFa(m.overdueWorks.length) + ' کار مانده به هفته بعد (+۷ روز)</button>'
          : '');
    }
    function rolloverOverdueWorksToNextWeek() {
      const today = todayJalali();
      const overdue = (state.workItems || []).filter(w => {
        if (isWorkDone(w) || isWorkCanceled(w) || !w.dueDate) return false;
        const dd = normalizeDateStr(w.dueDate);
        return dd && dd < today;
      });
      if (!overdue.length) return showToast('کار عقب‌افتاده‌ای وجود ندارد');
      const nextWeekDate = shiftJalaliDate(today, 7);
      overdue.forEach(w => {
        w.dueDate = nextWeekDate;
        enqueueOp('updateWorkItem', Object.assign({}, w, { dueDate: nextWeekDate }), '');
      });
      saveStorage();
      renderAll();
      renderReviewSheet();
      showToast(toFa(overdue.length) + ' کار مانده به ' + toFa(nextWeekDate) + ' منتقل شد');
    }


    loadStorage();
    try { if (localStorage.getItem('cutkif_start_priv') === '1') isPrivacyOn = true; } catch (e) {}
    applyTheme(getCurrentTheme(), false);
    updatePrivacyBtn();
    openPinLockIfEnabled();
    rebuildState();
    renderAll();

    // پشتیبانی از PWA App Shortcuts (?a=batch | ?a=tx | ?a=payment)
    try {
      const qa = new URLSearchParams(location.search).get('a');
      if (qa && ['batch', 'tx', 'payment'].includes(qa)) openActionForm(qa);
      else if (qa === 'sms') openSmsImport('');
      // Web Share Target: پیامک «اشتراک‌گذاری»‌شده از اپ پیام‌ها (اندروید)
      const shared = new URLSearchParams(location.search);
      const sharedText = [shared.get('title'), shared.get('text'), shared.get('url')].filter(Boolean).join('\n').trim();
      if (sharedText) {
        // اول آدرس را پاک کن، بعد شیت را باز کن (شیت خودش یک ورودی history اضافه می‌کند)
        try { history.replaceState(history.state, '', location.pathname); } catch (e2) {}
        openSmsImport(sharedText);
      }
    } catch (e) {}

    syncNow(false);


    // ==================== v64: ویرایش صوتی عمومی + پریست شغلی + سهمیه روزانه + خلاصه هفتگی + آنبوردینگ + تکرار پیامک ====================

    function parseVoiceDayOfMonth(txt) {
      const m = normFa(txt).match(/(?:روز|بکن|ببر|تغییر\s*بده\s*به|بذار\s*روی?)\s*(\d{1,2})(?:\s*ام|م)?\b/)
        || normFa(txt).match(/\b(\d{1,2})\s*(?:ام|م)\b/);
      if (!m) return 0;
      const d = parseInt(toEn(m[1]), 10);
      return (d >= 1 && d <= 30) ? d : 0;
    }

    function parseVoiceExplicitJalaliDate(txt) {
      const s = toEn(normFa(txt));
      const months = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
      const curParts = parseJalaliParts(todayJalali()) || [1405, 1, 1];
      for (let i = 0; i < months.length; i++) {
        const re = new RegExp('(\\d{1,2})\\s*' + months[i]);
        const m = s.match(re);
        if (m) {
          const day = Math.min(31, Math.max(1, parseInt(m[1], 10)));
          const mo = i + 1;
          const yr = (mo < curParts[1] - 6) ? curParts[0] + 1 : curParts[0];
          return yr + '/' + String(mo).padStart(2, '0') + '/' + String(day).padStart(2, '0');
        }
      }
      const wdMap = { 'شنبه': 6, 'یکشنبه': 0, 'یک شنبه': 0, 'دوشنبه': 1, 'سه شنبه': 2, 'سه‌شنبه': 2, 'چهارشنبه': 3, 'پنجشنبه': 4, 'پنج شنبه': 4, 'جمعه': 5 };
      for (const [wName, targetJsDay] of Object.entries(wdMap)) {
        if (s.includes(wName)) {
          const now = new Date();
          let diff = (targetJsDay - now.getDay() + 7) % 7;
          if (diff === 0) diff = 7;
          const next = new Date(now.getTime() + diff * 86400000);
          return jalaliFromOffset(diff);
        }
      }
      if (s.includes('پس‌فردا') || s.includes('پس فردا')) return jalaliFromOffset(2);
      if (s.includes('فردا')) return jalaliFromOffset(1);
      if (s.includes('امروز')) return todayJalali();
      return '';
    }

    function buildVoiceEditDiff(entityType, target, changes) {
      const diffLines = [];
      if (entityType === 'bill') {
        if (changes.amount > 0 && changes.amount !== Number(target.amount)) {
          diffLines.push({ field: 'مبلغ قسط', before: fmt(target.amount) + ' تومان', after: fmt(changes.amount) + ' تومان' });
        }
        if (changes.payDay > 0 && changes.payDay !== Number(target.payDay || target.dueDay || 15)) {
          diffLines.push({ field: 'روز پرداخت', before: 'روز ' + toFa(target.payDay || target.dueDay || 15), after: 'روز ' + toFa(changes.payDay) });
        }
      } else if (entityType === 'sub') {
        if (changes.amount > 0) {
          const newCur = changes.currency || target.currency || 'IRT';
          diffLines.push({ field: 'مبلغ اشتراک', before: formatSubOrigPrice(target), after: formatSubOrigPrice({ amount: changes.amount, currency: newCur }) });
        }
        if (changes.renewDay > 0 && changes.renewDay !== Number(target.renewDay || 1)) {
          diffLines.push({ field: 'روز تمدید', before: 'روز ' + toFa(target.renewDay || 1), after: 'روز ' + toFa(changes.renewDay) });
        }
      } else if (entityType === 'goal') {
        if (changes.targetAmount > 0 && changes.targetAmount !== Number(target.targetAmount || 0)) {
          diffLines.push({ field: 'مبلغ هدف', before: fmt(target.targetAmount || 0) + ' تومان', after: fmt(changes.targetAmount) + ' تومان' });
        }
        if (changes.savedAmount >= 0 && changes.savedAmount !== undefined && changes.savedAmount !== Number(target.savedAmount || 0)) {
          diffLines.push({ field: 'پس‌انداز فعلی', before: fmt(target.savedAmount || 0) + ' تومان', after: fmt(changes.savedAmount) + ' تومان' });
        }
      } else if (entityType === 'debt') {
        if (changes.amount > 0 && changes.amount !== Number(target.amount || 0)) {
          diffLines.push({ field: target.type === 'owed_to_me' ? 'مبلغ طلب' : 'مبلغ بدهی', before: fmt(target.amount || 0) + ' تومان', after: fmt(changes.amount) + ' تومان' });
        }
        if (changes.dueDate && changes.dueDate !== (target.dueDate || '')) {
          diffLines.push({ field: 'تاریخ سررسید', before: target.dueDate ? toFa(target.dueDate) : 'نداشت', after: toFa(changes.dueDate) });
        }
      } else if (entityType === 'card') {
        if (changes.currentBalance !== undefined && changes.currentBalance !== Number(target.currentBalance || 0)) {
          diffLines.push({ field: 'موجودی کارت', before: fmt(target.currentBalance || 0) + ' تومان', after: fmt(changes.currentBalance) + ' تومان' });
        }
      } else if (entityType === 'work') {
        if (changes.dueDate) {
          diffLines.push({ field: 'مهلت تحویل', before: target.dueDate ? toFa(target.dueDate) : 'نداشت', after: toFa(changes.dueDate) });
        }
        if (changes.status && changes.status !== target.status) {
          diffLines.push({ field: 'وضعیت کار', before: target.status || 'در حال ادیت', after: changes.status });
        }
        if (changes.amount > 0 && changes.amount !== Number(target.amount)) {
          diffLines.push({ field: 'مبلغ کار', before: fmt(target.amount) + ' تومان', after: fmt(changes.amount) + ' تومان' });
        }
      } else if (entityType === 'reminder') {
        if (changes.dueDate && changes.dueDate !== (target.dueDate || '')) {
          diffLines.push({ field: 'تاریخ یادآور', before: toFa(target.dueDate || 'نداشت'), after: toFa(changes.dueDate) });
        }
        if (changes.amount > 0 && changes.amount !== Number(target.amount)) {
          diffLines.push({ field: 'مبلغ یادآور', before: fmt(target.amount) + ' تومان', after: fmt(changes.amount) + ' تومان' });
        }
        if (changes.title && changes.title !== target.title) {
          diffLines.push({ field: 'عنوان یادآور', before: target.title || '', after: changes.title });
        }
      } else if (entityType === 'tx') {
        if (changes.amount > 0 && changes.amount !== Number(target.amount)) {
          diffLines.push({ field: 'مبلغ تراکنش', before: fmt(target.amount) + ' تومان', after: fmt(changes.amount) + ' تومان' });
        }
      }
      return diffLines;
    }

    function matchEntitiesByKeyword(list, queryTxt, labelFn) {
      const q = normFa(queryTxt).replace(/\s+/g, ' ').trim();
      if (!q || !list || !list.length) return [];
      const stop = new Set([
        'رو','را','بکن','بکنش','کن','ببر','ببرش','تغییر','تغییرش','بده','به','از','روی','در','بشه','شد','کردم','بذار','بزار','بزن',
        'ویرایش','اصلاح','آپدیت','عوض','تنظیم','قسط','اقساط','قسطم','اشتراک','سرویس','کار','پروژه','ویدیو','یادآور','یادآوری','یاداور','یاداوری',
        'تراکنش','هدف','پس‌انداز','پس','انداز','بدهی','طلب','قرض','دنگ','کارت','حساب','موجودی','موجودی‌ش','مبلغ','مبلغش','قیمت','قیمتش',
        'روز','تاریخ','سررسید','سررسیدش','مهلت','تحویل','شده','تمدید','تومان','تومن','میلیون','هزار','دلار','یورو','دیروز','امروز','فردا','یکی','از'
      ]);
      const tokens = q.split(/\s+/).filter(w => w.length >= 2 && !stop.has(w) && !/^\d+$/.test(toEn(w)));
      if (!tokens.length) return [];
      const scored = list.map(item => {
        const lbl = normFa(labelFn(item));
        let score = 0;
        tokens.forEach(t => { if (lbl.includes(t)) score += t.length; });
        return { item, score };
      }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
      if (!scored.length) return [];
      const topScore = scored[0].score;
      return scored.filter(x => x.score >= topScore * 0.7).map(x => x.item);
    }

    function resolveVoiceEditMatches(list, txt, labelFn) {
      const m = matchEntitiesByKeyword(list, txt, labelFn);
      if (m.length) return m;
      // اگر نام دقیق گفته نشده ولی موجودی فعال وجود دارد: اگر ۱ مورد است مستقیم انتخاب کن، وگرنه فهرست انتخاب بده
      return list.length ? list.slice(0, 6) : [];
    }

    function parseVoiceEditCommand(txt, d, amt, accList) {
      const hasEditVerb = /(?:رو\s*بکن|را\s*بکن|بکن(?:ش)?|بشه|ببر(?:ش)?|تغییر(?:ش)?\s*بده|عوض\s*کن|آپدیت\s*کن|ویرایش(?:\s*کن)?|اصلاح(?:\s*کن)?|تنظیم\s*کن|بذار(?:\s*روی?)?|بزار(?:\s*روی?)?|بزن\s*روی?|تحویل\s*شد|تحویل\s*دادم)/.test(txt);
      if (!hasEditVerb) return null;
      if (/(?:آخرین|اخری|تراکنش\s*قبلی)/.test(txt)) return null; // handled by existing editLastTx

      // ۱) ویرایش قسط («مبلغ قسط لپ‌تاپ رو بکن ۵ میلیون» / «روز قسط وام رو بکن ۱۰ام»)
      if (/(?:قسط|اقساط)/.test(txt) && !/(?:ثبت\s*کن|اضافه\s*کن|جدید|قفل\s*کن)/.test(txt)) {
        const bills = getLockedBills().filter(b => !billIsFinished(b));
        if (!bills.length) return null;
        const hasDayCue = /(?:روز\s*قسط|روز\s*سررسید|سررسیدش?|روز\s*\d|\b\d{1,2}\s*(?:ام|م)\b)/.test(toEn(normFa(txt)));
        const newDay = hasDayCue ? parseVoiceDayOfMonth(txt) : 0;
        // اگر هم مبلغ هست هم روز، یا فقط مبلغ: مراقب باشیم عدد روز به عنوان مبلغ اشتباه نشود
        const newAmt = (amt >= 1000 || (amt > 0 && !hasDayCue)) ? amt : 0;
        if (!newDay && !newAmt) return null;
        const matches = resolveVoiceEditMatches(bills, txt, b => (b.title || '') + ' ' + (b.card || ''));
        if (!matches.length) return null;
        const changes = {};
        if (newAmt > 0) changes.amount = newAmt;
        if (newDay > 0) changes.payDay = newDay;
        if (matches.length === 1) {
          const b = matches[0];
          const diffLines = buildVoiceEditDiff('bill', b, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'bill', entityTitle: 'ویرایش قسط', targetId: b.id, targetLabel: b.title + (b.card ? (' (' + b.card + ')') : ''), changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'bill', entityTitle: 'ویرایش قسط', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(b => ({ id: b.id, label: b.title + ' — ' + fmt(b.amount) + ' ت (روز ' + toFa(b.payDay || 15) + ')' })) };
      }

      // ۲) ویرایش اشتراک («اشتراک کلاد رو بکن ۲۵ دلار» / «مبلغ اشتراک نتفلیکس بشه ۵۰۰ هزار»)
      if (/(?:اشتراک|سرویس)/.test(txt) && !/(?:ثبت\s*کن|اضافه\s*کن|جدید|پرداخت)/.test(txt)) {
        const subs = getSubs().filter(s => s.active !== false);
        if (!subs.length) return null;
        let newAmt = 0, newCur = '';
        const fxM = toEn(txt).match(/(\d+(?:\.\d+)?)\s*(دلار|یورو|\$|€)/);
        if (fxM) {
          newAmt = parseFloat(fxM[1]) || 0;
          newCur = (fxM[2] === 'یورو' || fxM[2] === '€') ? 'EUR' : 'USD';
        } else if (amt > 0) {
          newAmt = amt; newCur = 'IRT';
        }
        const hasDayCue = /(?:روز|تمدید|\b\d{1,2}\s*(?:ام|م)\b)/.test(toEn(normFa(txt)));
        const newDay = hasDayCue ? parseVoiceDayOfMonth(txt) : 0;
        if (!newAmt && !newDay) return null;
        const matches = resolveVoiceEditMatches(subs, txt, s => s.title || '');
        if (!matches.length) return null;
        const changes = {};
        if (newAmt > 0) { changes.amount = newAmt; if (newCur) changes.currency = newCur; }
        if (newDay > 0) changes.renewDay = newDay;
        if (matches.length === 1) {
          const s = matches[0];
          const diffLines = buildVoiceEditDiff('sub', s, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'sub', entityTitle: 'ویرایش اشتراک', targetId: s.id, targetLabel: s.title, changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'sub', entityTitle: 'ویرایش اشتراک', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(s => ({ id: s.id, label: s.title + ' — ' + formatSubOrigPrice(s) })) };
      }

      // ۳) ویرایش هدف و پس‌انداز («هدف دوربین رو بکن ۱۰۰ میلیون» / «پس‌انداز دوربین بشه ۴۰ میلیون»)
      if (/(?:هدف|پس‌انداز|پس\s*انداز)/.test(txt) && !/(?:ثبت\s*کن|اضافه\s*کن|جدید|بساز)/.test(txt) && amt > 0) {
        const goals = getGoals();
        if (!goals.length) return null;
        const isSaved = /(?:پس‌انداز|پس\s*انداز|ذخیره|جمع\s*شده)/.test(txt) && !/(?:مبلغ\s*هدف|سقف\s*هدف)/.test(txt);
        const changes = isSaved ? { savedAmount: amt } : { targetAmount: amt };
        const matches = resolveVoiceEditMatches(goals, txt, g => g.title || g.name || '');
        if (!matches.length) return null;
        if (matches.length === 1) {
          const g = matches[0];
          const diffLines = buildVoiceEditDiff('goal', g, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'goal', entityTitle: 'ویرایش هدف', targetId: g.id, targetLabel: g.title || g.name || 'هدف', changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'goal', entityTitle: 'ویرایش هدف', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(g => ({ id: g.id, label: (g.title || g.name || 'هدف') + ' — ' + fmt(g.savedAmount || 0) + ' / ' + fmt(g.targetAmount || 0) + ' ت' })) };
      }

      // ۴) ویرایش قرض و دنگ / بدهی و طلب («بدهی به همکار رو بکن ۳ میلیون» / «سررسید طلب ...»)
      if (/(?:بدهی|طلب|قرض|دنگ)/.test(txt) && !/(?:ثبت\s*کن|اضافه\s*کن|جدید|تسویه)/.test(txt)) {
        const debts = getDebts().filter(x => !x.settled);
        if (!debts.length) return null;
        const changes = {};
        const newDate = parseVoiceExplicitJalaliDate(txt);
        if (newDate) changes.dueDate = newDate;
        if (amt > 0) changes.amount = amt;
        if (!Object.keys(changes).length) return null;
        const matches = resolveVoiceEditMatches(debts, txt, x => (x.person || '') + ' ' + (x.notes || ''));
        if (!matches.length) return null;
        if (matches.length === 1) {
          const x = matches[0];
          const diffLines = buildVoiceEditDiff('debt', x, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'debt', entityTitle: x.type === 'owed_to_me' ? 'ویرایش طلب' : 'ویرایش بدهی', targetId: x.id, targetLabel: debtDueTitle(x), changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'debt', entityTitle: 'ویرایش بدهی/طلب', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(x => ({ id: x.id, label: debtDueTitle(x) + ' — ' + fmt(x.amount) + ' ت' })) };
      }

      // ۵) ویرایش موجودی کارت («موجودی کارت بلو رو بکن ۵۰ میلیون»)
      if (/(?:موجودی\s*کارت|موجودی\s*حساب|موجودی)/.test(txt) && amt >= 0 && /(?:کارت|حساب|بلو|ملت|ملی|سامان|پاسارگاد|تجارت|صادرات|سپه|پارسیان|کشاورزی|رسالت|مهر|شهر|آینده|رفاه|اقتصاد)/.test(txt)) {
        const accs = (state.accounts || []).filter(a => !a.archived);
        if (!accs.length) return null;
        const matches = resolveVoiceEditMatches(accs, txt, a => (a.name || '') + ' ' + (a.notes || ''));
        if (!matches.length) return null;
        const changes = { currentBalance: amt };
        if (matches.length === 1) {
          const a = matches[0];
          const diffLines = buildVoiceEditDiff('card', a, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'card', entityTitle: 'ویرایش موجودی کارت', targetId: a.id, targetLabel: a.name, changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'card', entityTitle: 'ویرایش موجودی کارت', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(a => ({ id: a.id, label: a.name + ' — ' + fmt(a.currentBalance || 0) + ' ت' })) };
      }

      // ۶) ویرایش کار / پروژه («مهلت کار ... رو بکن پنجشنبه» / «مبلغ کار ... رو بکن ۴ میلیون»)
      if (/(?:مهلت\s*کار|تحویل\s*کار|مبلغ\s*کار|^کار\s+|ویدیو|پروژه)/.test(txt) && !/(?:ثبت\s*کن|جدید)/.test(txt)) {
        const isDeliverCmd = /(?:تحویل\s*شد|تحویل\s*دادم)/.test(txt);
        const works = (state.workItems || []).filter(w => isDeliverCmd ? isWorkOpen(w) : !isWorkCanceled(w));
        const changes = {};
        if (isDeliverCmd) changes.status = 'تحویل شده';
        const newDate = parseVoiceExplicitJalaliDate(txt);
        if (newDate && /(?:مهلت|ددلاین|تحویل|بکن|ببر|تغییر|ویرایش)/.test(txt) && !changes.status) changes.dueDate = newDate;
        if (amt > 0 && /(?:مبلغ|قیمت|هزینه|بکن|بشه|تغییر|ویرایش)/.test(txt)) changes.amount = amt;
        if (!Object.keys(changes).length) return null;
        if (changes.status && !matchEntitiesByKeyword(works, txt, w => (w.title || '')).length) return null;
        const matches = resolveVoiceEditMatches(works, txt, w => (w.title || '') + ' ' + (w.client || ''));
        if (!matches.length) return null;
        if (matches.length === 1) {
          const w = matches[0];
          const diffLines = buildVoiceEditDiff('work', w, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'work', entityTitle: 'ویرایش کار', targetId: w.id, targetLabel: (w.title || w.type) + ' (' + (w.client || '') + ')', changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'work', entityTitle: 'ویرایش کار', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(w => ({ id: w.id, label: (w.title || w.type) + ' — ' + (w.client || '') })) };
      }

      // ۷) ویرایش یادآور تقویمی یا مالی («یادآوری دندان‌پزشکی رو ببر ۵ دی» / «مبلغ یادآور ...»)
      if (/(?:یادآور|یادآوری|یاداور|یاداوری)/.test(txt) && !/(?:ثبت\s*کن|جدید|اضافه\s*کن)/.test(txt)) {
        const rems = getReminders().filter(r => !r.done);
        if (!rems.length) return null;
        const changes = {};
        const newDate = parseVoiceExplicitJalaliDate(txt);
        if (newDate) changes.dueDate = newDate;
        if (amt > 0 && !newDate) changes.amount = amt;
        if (!Object.keys(changes).length) return null;
        const matches = resolveVoiceEditMatches(rems, txt, r => r.title || '');
        if (!matches.length) return null;
        if (matches.length === 1) {
          const r = matches[0];
          const diffLines = buildVoiceEditDiff('reminder', r, changes);
          if (!diffLines.length) return null;
          return { kind: 'editItem', entityType: 'reminder', entityTitle: 'ویرایش یادآور', targetId: r.id, targetLabel: r.title, changes, diffLines, needsChoice: false };
        }
        return { kind: 'editItem', entityType: 'reminder', entityTitle: 'ویرایش یادآور', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: matches.slice(0, 6).map(r => ({ id: r.id, label: r.title + ' — ' + toFa(r.dueDate || '') })) };
      }

      // ۸) ویرایش تراکنش («تراکنش دیروز ۲۵۰ رو بکن ۳۰۰»)
      if (/(?:تراکنش|خرج|هزینه)/.test(txt) && /(?:رو\s*بکن|را\s*بکن|بکن|بشه|تغییر\s*بده|ویرایش)/.test(txt)) {
        const parts = txt.split(/(?:رو\s*بکن|را\s*بکن|بکن|بشه|تغییر\s*بده\s*به|به)/);
        if (parts.length >= 2) {
          const oldAmt = extractPersianAmount(parts[0].replace(/(?:پریروز|دیروز|امروز)/g, ' '));
          const newAmt = extractPersianAmount(parts[parts.length - 1]);
          if (newAmt > 0 && oldAmt > 0 && oldAmt !== newAmt) {
            const wantDate = /(?:دیروز|امروز|پریروز)/.test(parts[0]) ? detectVoiceDate(parts[0]) : '';
            const txs = (state.transactions || []).filter(t => {
              const okAmt = Math.abs(Number(t.amount) - oldAmt) <= Math.max(1000, oldAmt * 0.02) || Number(t.amount) === oldAmt * 1000;
              const okDate = !wantDate || normalizeDateStr(t.date) === wantDate;
              return okAmt && okDate;
            });
            const exactNewAmt = (oldAmt < 10000 && txs.some(t => Number(t.amount) === oldAmt * 1000) && newAmt < 10000) ? newAmt * 1000 : newAmt;
            if (!txs.length) return null;
            const changes = { amount: exactNewAmt };
            if (txs.length === 1) {
              const t = txs[0];
              const diffLines = buildVoiceEditDiff('tx', t, changes);
              return { kind: 'editItem', entityType: 'tx', entityTitle: 'ویرایش تراکنش', targetId: t.id, targetLabel: (t.notes || t.category) + ' (' + toFa(t.date) + ')', changes, diffLines, needsChoice: false };
            }
            return { kind: 'editItem', entityType: 'tx', entityTitle: 'ویرایش تراکنش', targetId: '', targetLabel: '', changes, diffLines: [], needsChoice: true, candidates: txs.slice(0, 6).map(t => ({ id: t.id, label: (t.notes || t.category) + ' — ' + fmt(t.amount) + ' ت (' + toFa(t.date) + ')' })) };
          }
        }
      }
      return null;
    }

    function pickVoiceEditCandidate(idx, candId) {
      const it = aiParsedItems[idx];
      if (!it || it.kind !== 'editItem') return;
      let target = null, label = '';
      if (it.entityType === 'bill') { target = getLockedBills().find(x => x.id === candId); if (target) label = target.title + (target.card ? (' (' + target.card + ')') : ''); }
      else if (it.entityType === 'sub') { target = getSubs().find(x => x.id === candId); if (target) label = target.title; }
      else if (it.entityType === 'goal') { target = getGoals().find(x => x.id === candId); if (target) label = target.title || target.name || 'هدف'; }
      else if (it.entityType === 'debt') { target = getDebts().find(x => x.id === candId); if (target) label = debtDueTitle(target); }
      else if (it.entityType === 'card') { target = (state.accounts || []).find(x => x.id === candId); if (target) label = target.name; }
      else if (it.entityType === 'work') { target = (state.workItems || []).find(x => x.id === candId); if (target) label = (target.title || target.type) + ' (' + (target.client || '') + ')'; }
      else if (it.entityType === 'reminder') { target = getReminders().find(x => x.id === candId); if (target) label = target.title; }
      else if (it.entityType === 'tx') { target = (state.transactions || []).find(x => x.id === candId); if (target) label = (target.notes || target.category) + ' (' + toFa(target.date) + ')'; }
      if (!target) return;
      it.targetId = candId;
      it.targetLabel = label;
      it.needsChoice = false;
      it.diffLines = buildVoiceEditDiff(it.entityType, target, it.changes || {});
      renderAiPreviewList();
    }

    function applyVoiceEditItem(it) {
      const ch = it.changes || {};
      if (it.entityType === 'bill') {
        const list = getLockedBills();
        const b = list.find(x => x.id === it.targetId);
        if (!b) return false;
        if (ch.amount > 0) b.amount = ch.amount;
        if (ch.payDay > 0) b.payDay = Math.min(30, ch.payDay);
        saveLockedBills(list);
        return true;
      }
      if (it.entityType === 'sub') {
        const list = getSubs();
        const s = list.find(x => x.id === it.targetId);
        if (!s) return false;
        if (ch.amount > 0) s.amount = ch.amount;
        if (ch.currency) s.currency = ch.currency;
        if (ch.renewDay > 0) s.renewDay = Math.min(30, ch.renewDay);
        saveSubs(list);
        return true;
      }
      if (it.entityType === 'goal') {
        const list = getGoals();
        const g = list.find(x => x.id === it.targetId);
        if (!g) return false;
        if (ch.targetAmount > 0) g.targetAmount = ch.targetAmount;
        if (ch.savedAmount !== undefined && ch.savedAmount >= 0) g.savedAmount = ch.savedAmount;
        saveGoals(list);
        return true;
      }
      if (it.entityType === 'debt') {
        const list = getDebts();
        const d = list.find(x => x.id === it.targetId);
        if (!d) return false;
        if (ch.amount > 0) d.amount = ch.amount;
        if (ch.dueDate) d.dueDate = ch.dueDate;
        saveDebts(list);
        return true;
      }
      if (it.entityType === 'card') {
        const acc = (state.accounts || []).find(x => x.id === it.targetId);
        if (!acc) return false;
        const delta = (Number(ch.currentBalance) || 0) - (Number(acc.currentBalance) || 0);
        const newInit = (Number(acc.initialBalance) || 0) + delta;
        enqueueOp('updateAccount', {
          id: acc.id,
          name: acc.name,
          type: acc.type || 'کارت بانکی',
          initialBalance: newInit,
          notes: acc.notes || '',
          cardNumber: acc.cardNumber || ''
        }, 'موجودی کارت ویرایش شد');
        return true;
      }
      if (it.entityType === 'work') {
        const w = (state.workItems || []).find(x => x.id === it.targetId);
        if (!w) return false;
        if (ch.dueDate !== undefined || ch.amount > 0) {
          enqueueOp('updateWorkItem', Object.assign({}, w, {
            dueDate: ch.dueDate !== undefined ? ch.dueDate : w.dueDate,
            amount: ch.amount > 0 ? ch.amount : w.amount
          }), 'کار ویرایش شد');
        }
        if (ch.status && ch.status !== w.status) {
          enqueueOp('updateWorkStatus', { id: w.id, newStatus: ch.status, finalAmount: ch.amount > 0 ? ch.amount : w.amount }, 'کار تحویل شد');
        }
        return true;
      }
      if (it.entityType === 'reminder') {
        const list = getReminders();
        const r = list.find(x => x.id === it.targetId);
        if (!r) return false;
        if (ch.dueDate) r.dueDate = ch.dueDate;
        if (ch.amount > 0) r.amount = ch.amount;
        if (ch.title) r.title = ch.title;
        saveReminders(list);
        return true;
      }
      if (it.entityType === 'tx') {
        const t = (state.transactions || []).find(x => x.id === it.targetId);
        if (!t) return false;
        return !!updateTxSmart(Object.assign({}, t, { amount: ch.amount > 0 ? ch.amount : t.amount }), 'تراکنش ویرایش شد');
      }
      return false;
    }

    // ==================== پریست‌های شغلی اختیاری (فیلترشده بر اساس مدل درآمدی) ====================
    var JOB_PRESETS_MAP = {
      video:     { kind: 'project', org: 'کارفرما', item: 'ویدیو',  label: 'تدوین و محتوا',     sub: 'کارفرما / ویدیو' },
      design:    { kind: 'project', org: 'مشتری',   item: 'پروژه',  label: 'طراحی و نویسندگی',  sub: 'مشتری / پروژه' },
      dev:       { kind: 'project', org: 'کارفرما', item: 'پروژه',  label: 'برنامه‌نویسی و فنی', sub: 'کارفرما / پروژه' },
      freelance: { kind: 'project', org: 'کارفرما', item: 'کار',    label: 'فریلنسر عمومی',     sub: 'کارفرما / کار' },
      coach:     { kind: 'session', org: 'باشگاه',  item: 'جلسه',   label: 'مربی‌گری و ورزش',   sub: 'باشگاه / جلسه' },
      clinic:    { kind: 'session', org: 'کلینیک',  item: 'ویزیت',  label: 'کلینیک و درمان',    sub: 'کلینیک / ویزیت' },
      tutor:     { kind: 'session', org: 'آموزشگاه', item: 'کلاس',  label: 'آموزش و کلاس خصوصی', sub: 'آموزشگاه / کلاس' },
      consult:   { kind: 'session', org: 'مراجع',   item: 'جلسه',   label: 'مشاوره و کوچینگ',   sub: 'مراجع / جلسه' },
      salary:    { kind: 'finance', org: 'کارفرما', item: 'کار',    label: 'کارمندی و حقوق ثابت', sub: 'حقوق و بودجه ماهانه' },
      personal:  { kind: 'finance', org: 'طرف حساب', item: 'مورد',  label: 'مدیریت مالی شخصی',  sub: 'کارت، قسط و پس‌انداز' }
    };
    const JOB_PRESET_KEY = 'jib_job_preset_v1';
    function renderJobPresetsForModel(kind) {
      const grid = document.getElementById('jobPresetsGrid');
      if (!grid) return;
      const k = kind || (typeof getIncomeModel === 'function' ? getIncomeModel().kind : 'project');
      let cur = '';
      try { cur = localStorage.getItem(JOB_PRESET_KEY) || ''; } catch (e) {}
      const entries = Object.keys(JOB_PRESETS_MAP).filter(key => JOB_PRESETS_MAP[key].kind === k);
      grid.innerHTML = entries.map(key => {
        const p = JOB_PRESETS_MAP[key];
        const act = cur === key ? ' active' : '';
        return '<button type="button" class="job-preset-btn' + act + '" data-preset="' + key + '" onclick="applyJobPreset(\'' + key + '\')">' +
          '<strong>' + escapeHtml(p.label) + '</strong>' +
          '<span>' + escapeHtml(p.sub) + '</span>' +
        '</button>';
      }).join('');
    }
    function applyJobPreset(key) {
      const p = JOB_PRESETS_MAP[key];
      if (!p) return;
      let cur = '';
      try { cur = localStorage.getItem(JOB_PRESET_KEY) || ''; } catch (e) {}
      if (cur === key) {
        try { localStorage.removeItem(JOB_PRESET_KEY); } catch (e) {}
        renderJobPresetsForModel(p.kind);
        showToast('انتخاب شغل برداشته شد');
        return;
      }
      try { localStorage.setItem(JOB_PRESET_KEY, key); } catch (e) {}
      const curKind = typeof getIncomeModel === 'function' ? getIncomeModel().kind : p.kind;
      if (curKind !== p.kind && typeof setIncomeModelKind === 'function') setIncomeModelKind(p.kind);
      const orgEl = document.getElementById('cfgOrgName');
      const itemEl = document.getElementById('cfgItemName');
      if (orgEl) orgEl.value = p.org;
      if (itemEl) itemEl.value = p.item;
      if (typeof saveModelLabels === 'function') saveModelLabels();
      renderJobPresetsForModel(p.kind);
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => { updateNavGlassPill(true); syncAllSegmentedGlass(); });
      showToast('برچسب‌های «' + p.label + '» تنظیم شد');
    }
    function updateJobPresetUI() {
      const k = typeof getIncomeModel === 'function' ? getIncomeModel().kind : 'project';
      renderJobPresetsForModel(k);
    }

    // ==================== شیت جزئیات «امروز چقدر می‌تونم خرج کنم» ====================
    function openDailyBudgetSheet() {
      const box = document.getElementById('dailyBudgetSheetBody');
      if (!box) return;
      const da = computeDailyAllowance();
      const totalBal = getActiveTotalBalance();
      const baseBal = getSpendableBaseBalance();
      const excludedSavings = Math.max(0, totalBal - baseBal);
      const lockedOnSpendable = getSpendableLockedTotal();
      const isOver = da.remaining < 0;
      const remDisp = isOver ? Math.abs(da.remaining) : da.remaining;
      box.innerHTML =
        '<div class="set-card" style="text-align:center;margin-bottom:10px;">' +
          '<div class="row-sub" style="margin-bottom:4px;">' + (isOver ? 'بیشتر از سهم امروز' : 'باقی‌مانده قابل خرج امروز') + '</div>' +
          '<div style="font-size:28px;font-weight:700;font-variant-numeric:tabular-nums;color:' + (isOver || da.daily <= 0 ? 'var(--danger)' : 'var(--success)') + ';">' + maskAmt(fmt(remDisp)) + ' <span style="font-size:13px;font-weight:500;color:var(--muted);">تومان</span></div>' +
          '<div class="row-sub" style="margin-top:4px;">سهم امروز: ' + maskAmt(fmt(da.daily)) + ' ت — خرج امروز: ' + maskAmt(fmt(da.todaySpent)) + ' ت</div>' +
        '</div>' +
        '<div class="set-card">' +
          '<div class="set-row"><span class="row-sub">موجودی کل کارت‌های فعال</span><strong style="font-variant-numeric:tabular-nums;">' + maskAmt(fmtSigned(totalBal)) + ' ت</strong></div>' +
          (excludedSavings > 0 ? '<div class="set-row"><span class="row-sub">کارت‌های پس‌انداز (خارج از خرج روزانه)</span><strong style="font-variant-numeric:tabular-nums;color:var(--muted);">− ' + maskAmt(fmt(excludedSavings)) + ' ت</strong></div>' : '') +
          '<div class="set-row"><span class="row-sub">مبالغ قفل‌شده روی کارت‌های جاری</span><strong style="font-variant-numeric:tabular-nums;color:var(--warn);">− ' + maskAmt(fmt(lockedOnSpendable)) + ' ت</strong></div>' +
          (da.upcomingUnlocked > 0 ? '<div class="set-row"><span class="row-sub">اقساط و سررسیدهای قفل‌نشده این دوره</span><strong style="font-variant-numeric:tabular-nums;color:var(--warn);">− ' + maskAmt(fmt(da.upcomingUnlocked)) + ' ت</strong></div>' : '') +
          (da.savingsTarget > 0 ? '<div class="set-row"><span class="row-sub">هدف پس‌انداز ماهانه (کنارگذاشته‌شده)</span><strong style="font-variant-numeric:tabular-nums;color:var(--primary);">− ' + maskAmt(fmt(da.savingsTarget)) + ' ت</strong></div>' : '') +
          (da.spendCap > 0 ? '<div class="set-row"><span class="row-sub">سقف خرج ماهانه (مانده: ' + maskAmt(fmt(da.capRemaining)) + ' از ' + maskAmt(fmt(da.spendCap)) + ')</span><strong style="font-variant-numeric:tabular-nums;color:' + (da.capRemaining <= 0 ? 'var(--danger)' : 'var(--accent)') + ';">خرج دوره: ' + maskAmt(fmt(da.cycleSpent)) + ' ت</strong></div>' : '') +
          '<div class="set-row"><span class="row-sub">موجودی آزاد قابل خرج</span><strong style="font-variant-numeric:tabular-nums;color:var(--success);">' + maskAmt(fmt(da.spendable)) + ' ت</strong></div>' +
          '<div class="set-row"><span class="row-sub">روزهای باقی‌مانده دوره</span><strong style="font-variant-numeric:tabular-nums;">' + toFa(da.daysLeft) + ' روز</strong></div>' +
        '</div>' +
        '<div style="margin-top:10px;"><button type="button" class="btn btn-soft btn-sm" style="width:100%;" onclick="closeSheet(\'dailyBudgetSheet\'); if(typeof openSettingsModal===\'function\') openSettingsModal();">تنظیم یا تغییر سقف خرج ماهانه</button></div>';
      openSheet('dailyBudgetSheet');
    }

    // ==================== کارت خلاصه هفتگی (۷ روز اخیر) ====================
    function renderWeeklySummaryCard() {
      const box = document.getElementById('weeklySummaryCard');
      if (!box) return;
      const today = todayJalali();
      const start7 = jalaliFromOffset(-6);
      const txs = (state.transactions || []).filter(t => {
        const dt = normalizeDateStr(t.date);
        return dt && dt >= start7 && dt <= today;
      });
      const inc = realIncomeOf(txs);
      const exp = txs.filter(t => t.type === 'هزینه').reduce((s, t) => s + (Number(t.amount) || 0), 0);
      const net = inc - exp;
      let sentence = 'در ۷ روز اخیر هنوز تراکنشی ثبت نشده است.';
      if (inc > 0 || exp > 0) {
        sentence = net >= 0
          ? ('تراز هفته مثبت است؛ ' + maskAmt(fmt(net)) + ' تومان بیشتر از هزینه‌ها ذخیره کردی.')
          : ('هزینه‌های این هفته ' + maskAmt(fmt(Math.abs(net))) + ' تومان بیشتر از ورودی‌ها بوده است.');
      }
      box.innerHTML =
        '<div class="wk-sum-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<h3 class="sec-title" style="margin:0;font-size:15px;">خلاصه ۷ روز اخیر</h3>' +
            '<span class="row-sub">' + toFa(start7.slice(5)) + ' تا ' + toFa(today.slice(5)) + '</span>' +
          '</div>' +
          '<div class="wk-sum-grid">' +
            '<div class="wk-cell"><div class="wk-lbl">درآمد هفته</div><div class="wk-val" style="color:var(--success);">' + maskAmt(fmtCompact(inc)) + '</div></div>' +
            '<div class="wk-cell"><div class="wk-lbl">خرج هفته</div><div class="wk-val" style="color:var(--danger);">' + maskAmt(fmtCompact(exp)) + '</div></div>' +
            '<div class="wk-cell"><div class="wk-lbl">تراز هفته</div><div class="wk-val" style="color:' + (net >= 0 ? 'var(--primary)' : 'var(--danger)') + ';">' + maskAmt(fmtSigned(net)) + '</div></div>' +
          '</div>' +
          '<div class="wk-note">' + sentence + '</div>' +
        '</div>';
    }

    // ==================== حالت خالی ۳ مرحله‌ای برای کاربر جدید ====================
    function renderHomeOnboarding() {
      const box = document.getElementById('homeOnboardingCard');
      if (!box) return;
      const activeAccs = (state.accounts || []).filter(a => !a.archived);
      const hasTx = (state.transactions || []).length > 0;
      if (activeAccs.length > 0 && hasTx) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
      }
      if (activeAccs.length > 0 && !hasTx) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
      }
      const step1Done = activeAccs.length > 0;
      let hasPreset = false;
      try { hasPreset = !!localStorage.getItem(JOB_PRESET_KEY); } catch (e) {}
      box.style.display = 'block';
      box.innerHTML =
        '<div class="onb-card">' +
          '<h3 class="onb-title">شروع سریع با جیب</h3>' +
          '<p class="onb-sub">در ۳ قدم ساده حساب و کتابت را راه بینداز:</p>' +
          '<div class="onb-steps">' +
            '<button type="button" class="onb-step' + (step1Done ? ' done' : '') + '" onclick="openAccountModal(\'کارت بانکی\')">' +
              '<span style="display:flex;align-items:center;gap:10px;"><span class="onb-num">۱</span><span><strong>افزودن اولین کارت بانکی</strong><div class="row-sub">برای محاسبه موجودی و سهمیه خرج روزانه</div></span></span>' +
              '<span class="mini-btn">شروع</span>' +
            '</button>' +
            '<button type="button" class="onb-step' + (hasPreset ? ' done' : '') + '" onclick="openSettingsSheet(\'gen\')">' +
              '<span style="display:flex;align-items:center;gap:10px;"><span class="onb-num">۲</span><span><strong>انتخاب مدل کاری یا شغل</strong><div class="row-sub">فریلنسری، جلسه‌ای یا فقط مدیریت مالی</div></span></span>' +
              '<span class="mini-btn">تنظیم</span>' +
            '</button>' +
            '<button type="button" class="onb-step" onclick="openActionForm(\'tx\')">' +
              '<span style="display:flex;align-items:center;gap:10px;"><span class="onb-num">۳</span><span><strong>ثبت اولین تراکنش یا دستور صوتی</strong><div class="row-sub">یا پیامک بانکی را مستقیماً در اپ بچسبان</div></span></span>' +
              '<span class="mini-btn">ثبت</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    // ==================== تشخیص خودکار پرداخت تکراری از پیامک ====================
    function detectSmsRecurringMatch(it) {
      if (!it || it.type !== 'هزینه' || it.asTransfer || it.asBill || !(it.amount > 0)) return null;
      const curYm = monthKeyFromDate(normalizeDateStr(it.date) || todayJalali());
      const noteNorm = normFa(it.note || '').trim();
      const past = (state.transactions || []).filter(t => {
        if (t.type !== 'هزینه') return false;
        const ym = monthKeyFromDate(t.date);
        if (!ym || ym === curYm) return false;
        const amtDiff = Math.abs((Number(t.amount) || 0) - it.amount);
        const similarAmt = it.amount > 0 && (amtDiff / it.amount) <= 0.2;
        const tNote = normFa(t.notes || '').trim();
        const sameNote = noteNorm.length >= 3 && tNote.length >= 3 && (tNote.includes(noteNorm) || noteNorm.includes(tNote));
        return similarAmt && (sameNote || (it.account && t.fromAccount === it.account && Math.abs((parseJalaliParts(t.date) || [0,0,0])[2] - (parseJalaliParts(normalizeDateStr(it.date) || todayJalali()) || [0,0,0])[2]) <= 4));
      });
      if (!past.length) return null;
      const monthsSet = new Set(past.map(t => monthKeyFromDate(t.date)));
      return {
        monthsCount: monthsSet.size,
        title: (it.note && it.note.trim()) || (past[0].notes && past[0].notes.trim()) || 'پرداخت تکراری',
        amount: it.amount,
        card: it.account || '',
        day: (parseJalaliParts(normalizeDateStr(it.date) || todayJalali()) || [0, 0, 15])[2] || 15
      };
    }
    function renderSmsRecurringBadge(it, idx) {
      const rec = detectSmsRecurringMatch(it);
      if (!rec) return '';
      return '<div class="fx-status-bar" style="margin-top:6px;margin-bottom:0;padding:7px 10px;">' +
        '<span>پرداخت تکراری شناسایی شد (' + toFa(rec.monthsCount) + ' ماه قبل)</span>' +
        '<button type="button" class="mini-btn" style="color:var(--primary);" onclick="promoteSmsToRecurring(' + idx + ')">ثبت به عنوان قسط یا اشتراک</button>' +
      '</div>';
    }
    function promoteSmsToRecurring(idx) {
      const it = smsItems[idx];
      if (!it) return;
      const rec = detectSmsRecurringMatch(it) || { title: it.note || 'قسط ماهانه', amount: it.amount, card: it.account, day: 15 };
      openLockedBillsSheet(true);
      const tEl = document.getElementById('lbTitle'); if (tEl) tEl.value = rec.title;
      setMoneyInput('lbAmount', rec.amount || 0);
      const cEl = document.getElementById('lbCard'); if (cEl && rec.card) cEl.value = rec.card;
      const dEl = document.getElementById('lbDay'); if (dEl) dEl.value = String(Math.min(30, Math.max(1, rec.day || 15)));
      showToast('فرم قسط با اطلاعات پیامک پر شد');
    }

    if (typeof window !== 'undefined') {
      applyVoiceFabUI();
      window.addEventListener('resize', updateNavGlassPill);
      setTimeout(() => { applyVoiceFabUI(); updateNavGlassPill(); maybeAutoRefreshFx(); }, 180);
    }

    // v70 B6: محو شدن نرم دکمه صوتی هنگام اسکرول به پایین
    (function initVoiceFabScrollDim() {
      let lastY = 0;
      window.addEventListener('scroll', function() {
        const fab = document.getElementById('voiceFab');
        if (!fab) return;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        if (y > 40 && y > lastY + 8) fab.classList.add('is-dimmed');
        else if (y < lastY - 6 || y <= 24) fab.classList.remove('is-dimmed');
        lastY = y;
      }, { passive: true });
    })();

    // v70 B1: تنظیم خودکار پیش‌فرض «حساب شدن در خرج روزانه» هنگام تایپ نام کارت پس‌انداز جدید
    (function initAccDailyAutoHint() {
      let userTouched = false;
      const chk = document.getElementById('accIncludeDaily');
      const inp = document.getElementById('accName');
      if (chk) chk.addEventListener('change', () => { userTouched = true; });
      if (inp) {
        inp.addEventListener('focus', () => {
          const eid = (document.getElementById('accEditId') || {}).value || '';
          if (!eid) userTouched = false;
        });
        inp.addEventListener('input', () => {
          const eid = (document.getElementById('accEditId') || {}).value || '';
          if (eid || userTouched || !chk) return;
          chk.checked = !isCardSavingsLike({ name: inp.value, type: '' });
        });
      }
    })();


    // ==================== v75: میانبرهای کیبورد دسکتاپ و خروج امن از دستگاه ====================
    function logoutFromThisDevice() {
      if (!confirm('اتصال گوگل شیت و کلید امنیتی از روی این دستگاه پاک شود؟ (اطلاعات داخل گوگل شیت دست‌نخورده می‌ماند)')) return;
      config.apiUrl = '';
      config.secretKey = '';
      try {
        localStorage.removeItem(CFG_KEY);
        localStorage.removeItem(PIN_HASH_KEY);
        localStorage.removeItem('cutkif_pin_last');
        localStorage.removeItem('cutkif_cfg');
        localStorage.removeItem('cutkif_pin_hash');
      } catch (e) {}
      const uEl = document.getElementById('cfgApiUrl'); if (uEl) uEl.value = '';
      const sEl = document.getElementById('cfgSecretKey'); if (sEl) sEl.value = '';
      updateSyncUI('off', 'خارج شده از دستگاه');
      if (typeof updatePinSettingsUI === 'function') updatePinSettingsUI();
      showToast('کلید امنیتی از این دستگاه پاک شد');
    }
    function handleDesktopKeydown(e) {
      if (!e) return;
      const pinEl = document.getElementById('pinOverlay');
      if (pinEl && (pinEl.classList.contains('show') || pinEl.classList.contains('open') || pinEl.style.display === 'flex')) return;
      const key = String(e.key || '');
      const code = String(e.code || '');
      const kLow = key.toLowerCase();
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const editing = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

      if (key === 'Escape') {
        if (document.querySelector('.row-more-wrap.open')) {
          e.preventDefault();
          closeAllRowMoreMenus();
          return;
        }
        if (typeof openSheetStack !== 'undefined' && openSheetStack.length > 0) {
          e.preventDefault();
          closeSheet(openSheetStack[openSheetStack.length - 1]);
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (kLow === 'k' || code === 'KeyK')) {
        e.preventDefault();
        if (typeof openGlobalSearchSheet === 'function') openGlobalSearchSheet();
        return;
      }
      if (editing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (typeof anySheetOpen === 'function' && anySheetOpen()) return;

      if (key === '/' || code === 'Slash') {
        e.preventDefault();
        if (typeof openGlobalSearchSheet === 'function') openGlobalSearchSheet();
      } else if (kLow === 'n' || code === 'KeyN') {
        e.preventDefault();
        if (typeof openActionForm === 'function') openActionForm('tx');
      } else if (kLow === 'i' || code === 'KeyI') {
        e.preventDefault();
        if (typeof openActionForm === 'function') { openActionForm('tx'); if (typeof setTxType === 'function') setTxType('درآمد'); }
      } else if (kLow === 'w' || code === 'KeyW') {
        if (document.body.classList.contains('model-finance')) return;
        e.preventDefault();
        if (typeof openNewWorkByModel === 'function') openNewWorkByModel();
      } else if (kLow === 'v' || code === 'KeyV') {
        e.preventDefault();
        if (typeof openAiVoiceSheet === 'function') openAiVoiceSheet();
      } else if (key === '1' || key === '۱') {
        switchView('home');
      } else if (key === '2' || key === '۲') {
        switchView(document.body.classList.contains('model-finance') ? 'report' : 'clients');
      } else if (key === '3' || key === '۳') {
        switchView('tasks');
      } else if (key === '4' || key === '۴') {
        switchView('wallet');
      }
    }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('keydown', handleDesktopKeydown);
    }

    // ==================== v73: تبدیل خودکار تاریخ میلادی در فیلدهای تاریخ ====================
    function isDateFieldInput(el) {
      if (!el || el.tagName !== 'INPUT') return false;
      const ph = String(el.placeholder || '');
      const id = String(el.id || '');
      return ph.includes('YYYY/MM/DD') || ph.includes('140') || /(?:Date|Due)$/.test(id);
    }
    function getGregHintHost(el) {
      return (el && el.parentElement && el.parentElement.classList && el.parentElement.classList.contains('date-input-wrap'))
        ? el.parentElement : el;
    }
    function updateGregInputHint(el) {
      if (!isDateFieldInput(el)) return;
      const host = getGregHintHost(el);
      if (!host) return;
      let hint = (host.nextElementSibling && host.nextElementSibling.classList && host.nextElementSibling.classList.contains('greg-date-hint'))
        ? host.nextElementSibling : null;
      const conv = parseGregorianToJalali(el.value);
      if (conv) {
        const p = parseJalaliParts(conv);
        const nice = p ? (toFa(p[2]) + ' ' + (JALALI_MONTHS[p[1] - 1] || '') + ' ' + toFa(p[0])) : toFa(conv);
        if (!hint) {
          hint = document.createElement('div');
          hint.className = 'greg-date-hint';
          if (host.insertAdjacentElement) host.insertAdjacentElement('afterend', hint);
          else if (host.parentElement) host.parentElement.appendChild(hint);
        }
        hint.textContent = '= ' + nice;
      } else if (hint) {
        hint.remove();
      }
    }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('input', function(e) { updateGregInputHint(e.target); });
      document.addEventListener('focusout', function(e) {
        const el = e.target;
        if (!isDateFieldInput(el)) return;
        const conv = parseGregorianToJalali(el.value);
        if (conv) {
          el.value = conv;
          const host = getGregHintHost(el);
          const hint = (host && host.nextElementSibling && host.nextElementSibling.classList && host.nextElementSibling.classList.contains('greg-date-hint'))
            ? host.nextElementSibling : null;
          if (hint) hint.remove();
        }
      });
    }
