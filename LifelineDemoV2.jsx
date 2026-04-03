const { useState, useEffect, useRef } = React;

const T = {
  bg:"#FAFAF8", card:"#FFFFFF", text:"#1D1D1F", sub:"#86868B", mute:"#AEAEB2",
  accent:"#0071E3", accentBg:"rgba(0,113,227,0.06)",
  green:"#34C759", greenBg:"rgba(52,199,89,0.06)",
  orange:"#FF9F0A", orangeBg:"rgba(255,159,10,0.06)",
  red:"#FF3B30", redBg:"rgba(255,59,48,0.06)",
  purple:"#AF52DE", purpleBg:"rgba(175,82,222,0.06)",
  border:"rgba(0,0,0,0.04)", shadow:"0 2px 12px rgba(0,0,0,0.04)",
  font:"-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
};

const LIFELINE_LOGO = "data:image/jpeg;base64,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";
const EVIOS_LOGO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCACzAhYDASIAAhEBAxEB/8QAHQABAAICAwEBAAAAAAAAAAAAAAEIBgcEBQkDAv/EAFcQAAEDAwEDBQkKCwYCCQUAAAEAAgMEBQYRByExCBJBYYETIjJCUXGRlNIUFRg3UlZ1obKzFhcjNVRVYnSSscFTcnOCosIkQyUzNERjg9Hh8Cc2ZJOj/8QAGgEBAAIDAQAAAAAAAAAAAAAAAAQFAQMGAv/EADcRAAICAQIDBQYFAwQDAAAAAAABAgMEBRESITETQVFxoTIzYYGRsRQVIjTBJELRI1JickNT4f/aAAwDAQACEQMRAD8AuUpUKUAREQBERAEREAUKUQEKURAEREBCKUQBERAFClEAREQBCiICFKIgCIhQEIpRAAiIgCFE0QEKURAEREBCKUQAIiIAoUogCIiAIiICFKIgCIiAKFKIAiIgCIiAj0qURAEREAKhSiAIiICCiFEAUqFKAIiIAiIgCIiAIiIAiIgCIiAImqIAijVSgCIiAIiIAiIgCIiAIiIAiIgCJqiAIiIAiIgCIiAIiIAigkab1092yrGrS4tuV+tlI4eLLUsa70a6rKi30MOSXU7lFgtTte2cQP5kmVUZP7LHuHpDV9aTavs7qnBsWV0AJ+WXM+0AtnYW/wC1/Q19tX/uRmqLrrVfbLdm62u70Fb/AIFQ15+orsNVraa6mxNPoSiIsGQiIgCIiAIiIAiaogCL8vexjec9waPKTouO65W9p0dW0wPkMrf/AFWdmY3SOUi+MVVTTHSKohkP7LwV9SVgbkooUoZCIiAIiICCiFEAUhQpCAHgqiZptr2iW7Mb3bqO8xR01LcJ4YW+5IzzWNkc1o1Ld+4BW7PBef8AtG+MPJPpaq++crfSKoWTkprfkVupWShGPC9jL/x77TP15D6nF7Kj8e+039eQ+pxeysCx+z3C/wB5p7Raaf3RW1Li2KPnBvOIBJ3ndwBWbDYjtM+bh9Zi9pXNlWHW9pqK+hWRsyJ84ts+/wCPfab+vIfU4vZT8e+039eQ+pxeyvj+JHaX83T6zF7SfiQ2l/N0+sxe0vG2B/x9D1/VfH1Pv+Pjab+vIfU4vZT8fG039dw+pxeyvh+JHaX83T6zF7SfiQ2l/N0+sxe0n9B/x9B/VfH1Pt+Pjab+vIfU4vZQbeNpv68h9Ti9lfH8SG0v5un1mL2k/EhtL+bp9Zi9pP6D/j6D+r+Pqfb8fG039dw+pxeyudYdt+0esvlDSz3qJ0UtQxjwKSIaguAPirq/xIbTPm6fWYvaXYY7sY2i0l9oaqewFscVQx7z7oj3AOBJ8JeZfgeF7cPoZj+K3W+5bi/QXCeyVcVrqxS17oXCnmLA4MfpuJB3Eaqotx22bVbfcKigrLvFFUU8jopWGji1a5p0I8FXJVWOVphPvbkEGXUUWlNX6RVWg3NmA3O/zAf6etVGlyqdnZ2RT36FlnqahxwbWxxtnO3bLTmNBFk9yiqLVNJ3KcCnYzmB24O1aAdx3q17HBzQ4EEEagg8V5y66cDvVx+TVmv4U4JHQ1cvOuNqAgl1O98eneO9A07FJ1bDjBKytbLvNGnZMpNwm/I2qoRT2KiLcIERAEREAUdKaKUAXGulbT263VFfVyCOCnjdJI88A0DUrkrRHK0zQW7H4cSoptKq4flKnmne2EHh2n+S3Y9LusUF3mq+1VQcmayv233Pp71Vy2q5RUtC6V3ueI0sbi1mu7Ukak6LnYPtW2r5VlVBYqS9Rc+plDXOFHF3jOLneD0BaXA6laDkl4UaG0TZhXQ6VFbrFSBw3tiB3u7T9QXR5dWPjUuXAt+7kUmNO661LiZvuJrmxMa95e4NALiOJ8qr9yjdpOY4dmdLbrBcmU1NJRiRzXQMfq7nEa6uB8isG1VO5YXxiUP0e37RVNpkI2ZCUluuZZ58pQp3i9joWbdtphcAb5Dx/Q4vZVxbRNJUWqknlIMkkDHuOmmpLQSvO1p74edeh1g/MVv/AHWP7IUvWKa6+DgW3UjabZOblxPc5ynsTRFSFsERcW7XCjtVunuFwqI6elgYXySPOgaAm2/Qw3t1OQ97WNLnuDWgakk6ALT20vb3juOvloLCwXq4N1Bcx2kEZ63eN2elad21bZbpl9TNarLJLQWNpLdGnmvqet56B+z6Vq220dXca2OioKaaqqZTzWRRMLnOPUAr7E0pbcd/0/yVOTqL34avqZhmO1XN8nkeK28zU9M7/u1Ke5RgeQgbz26rCXvc92r3uefKTqt94DycrpXxx1eWV/vdE7f7lp9Hy6dbvBb9a+HKExDDcDx+22XH7UH3a4S6meV5klEbfJqdxc4jhpwKnV5eNGaqqX0Ik8e5wdlnqaK3IrwbIcBteLYRQ0VRQU8tdIwS1cr4w4mR28jU9A4DzLRvK2xOGzZNRZBb6ZkNPcYyyVrG6NErNN/kGrSPQVijU4XXdkl8zNuDKurtGzS1NUT08jZaeaSF7Tq1zHFpB7FsfCdtub43KyOev996NvGGtJedOp/hD06dS2/i2yvZ/tBwG132O3OtlXVU7TLJRP5gbINzxzN7fCB6FrTaLsDyjHYpK2yvF8omby2JvNnaP7njdm/qWPxeLkN12LZ/H/I/D5FKU4Pl8De2zXbFimZmOkExtt0d/wB1qHAc4/sO4O8249S2Pr5F5x6ywzad9HIw9YLSFYTYRtvnglgxzNKkyQOIZTXCQ99Gehsh6R+10dO7eK/M0pwXHTzXgTMbUOJ8Nn1LMKV+WOa9oc0gtI1BB3FfoKlLUIiIAuJdrlb7TQyV9zrIKOljGr5ZnhrR2npXWZ7lNsw7Gam+XV5EUQ0jjae+lefBY3rP1DUqlO0bPb/nN2fV3Wpc2na4+56RjiIoW9Q6T5Sd5U/CwJ5L36Jd5DysuNHLqze+eco610bpKXE7e64yjcKqo1ZF5w3wndui0/kO2XaHenOEl/moonHdHRgQgDyajee0rAI43yPDGNLnOOgAGpJ8i2LiWxTPsgYycWxttpnDUS1zu5kjqboXekBX0cXExY7y2+ZUPIyL3st/kYRX3q717+fXXStqXeWWdzj9ZXD7tNr/ANbJ/EVYq08mQkNN1yk8O+bT02mna4n+S71nJoxIAc693tx8vOiH+xeXqeJHkvselg5EubXqVaZU1LHc5lRM0jpDyF3lpzzMrU5poMlukIbwYKhxb/Cdy37ceTJZXtPvfklwid0d3jY8fUAsOyDk3ZZQtdJabnQXRrRqGOBheeoA6j6wsrPw7OTa+aMPEyYc0vofDFOURmNuexl5gpLvAPCLmdyk06i3d6QVu7AttGF5U9lMas2quduEFYQ0OP7L+B7dD1KomS4xf8aqTT3201VC/XQGRneu8zhuPYV0vOI4HTrWLdMxr48UOXkK866p7S5+Z6OggjUaHVSqb7IttF+xCeK33V8t0smoaYnu1kgHlY49H7J3eZW2xq+WvIrPBdrPVsqqSYate3oPSCOgjyFc/lYdmM/1dPEucfKheuXXwOyREUQkkFEKIApUKUAXn/tG+MLJPpaq++cvQDoXn/tG+MPJPpaq++crvRPbl5FVqnsxO/5PXxyY7/jv+7erwqj/ACevjkx3/Hf929XgWvWvfryPWl+6fmERFUFmNE0REAREQBNERAF0O0DG6XLcRuFiqgNKmIiN2ngPG9rh5joV3yLMZOLTXcYlFSWzPOy722rtN2qrZXRmOppZXRStPQ4HRZlsPzE4ZntJWSyFtDUn3PVjo5jjx7DoexbE5XWG+5LlTZlRRaRVOkFZzRwkA71x843dgVfdSV2NU4ZePz7+pzNkJY93LuPR2NzXsa9jg5rgCCDuIX6Wp+TJmf4S4Iy2VcnOuFp0gfqd7ovEd6N3YtsLkbqnVNwl3HR1WKyCku8IiLWbAiIgCIiA4l4r6a12upuNZII6emidLI49AA1VCNoGSVOW5hcL9Ul3/ESnuTT4kY3Nb6FYblbZoKKzwYfRS6T1mktXzTvbEDuafOfqCq6R0ro9IxuGDtfV9PIo9Sv4pdmu4yTZtjM+XZhQWOAHmzSAzOHiRje4+hXxtlDTW23U9vpI2xwU8bY42gcABoFpXkmYV71Y5LlVbFpV3Ic2n5w3shB49p/kFvNV+qZPbW8K6ImafR2dfE+rAVTOWF8YlD9Ht+0VbNVM5YfxiUP7g37RWNJ/cr5mdR9waVZ4Q869D7B+Yrf+6x/ZC88I/CHnXofYPzFb/wB2j+yFN1z+z5/wRdK6yOciIqAuT8yPaxjnvcGtaNSSdAAqg8ofahLl14fY7ROW2SjeRq0/9peOLj1Do9K29ypc1fjuGCyUE3Mr7rqwlp3shHhHt4elVJttHU19fT0NHE6apqJGxxMbxc4nQBXuk4i27efy/wAlPqOQ9+yj8zucGxK75lforPZ4efK/fJI7wImdLnHyfzVx9lmzTH8DtrWUUDai4vbpUVsjQXvPkHyW9QU7HcDosExaKjYxj7jO0PrJ9N73+QfsjgFm6i6hnyvk4x9n7knDw1VHil1CrTfdM45VNPQu/K0dpkaCBvDRCOcf/wChVk5pGxQvkedGsaXE9QVaeSs1962oZXkkw7/mnefLLISfsrXh/ohZZ4Lb6nvK/VKEPF/Ysxp0Bar5Utobctk1XUhmslvnjqG6cdNeYfqd9S2qFj+0ih988Av1CG850tvmDR+0GEj6wFGx58FsZeDN90OOuUfgau5Hl4NXgtwtL3851BWEsb5GPAd9rnLeBGqqxyMq58GXXy2k7p6RkmnWxxH+9WnCkajDhyJfHmacGXFQjU+2bY3acxp5bpaY4qC+tbqJGjRlR1PA6f2uPnVR7xba6z3Ke23GmkpquneWSRPGhaR/84r0RWl+U3s3Zkdgfk1ppx77W+Mulawb6iEcR1ubxHaPIpem6g62q7Hy+xGzsJTXHDqY1yX9qD5ZI8Iv1SXO0/6NmkO/Qf8AKJ83D0eRWNC85aKoqKSrhq6WV8NRDIJI5GnRzHA6gjtV7NkeXxZpg9FeAWip07lVsHiSt8LsO4jqIWNVxFXLtYrk/uNOyXNdnLqjLkKIqctCo/KvyyW7Z6MdhlPuK0MDS0Hc6Z4DnHsBDewrTbInyyNjiY573kNa1o1JJ3ABd7tHqX1m0DIKt51dLcp3b/J3Q6D0LsdilPDWbV8bp6gAsNcx+h4asBePraF2dMVj4y27lucva3de/iyzGw/ZHa8OtVPc7rTRVeQSsDpJHjnCn1HgM8mnAnifMtrKFK5C22dsnKb5nSV1xrjwxQREWs2BERAcS72y3XehkornRQVlNINHxTMDmkeYquG2LYA6ihmveECSWFoL5ba485wHSYzxP909nkVmkUjHyrMeW8GaLseFy2kjzkcx0bi17S1zToQRoQVtXkz5LktrzuG12iknuFvrXAVtOzwY2/2up3NLfr4eRbb2wbDabLckpbxY54LZJPJpcgW7nN/tGgeP0abtddejfsjAcKsGE2dtuslII9QDNO7fLM7yud0+bgOhXOVqdNtG227fd4FZRgWwt332S7zI0RFzxdEFEKIApChSgB4Lz/2j/GHkn0tVffOXoAV5/wC0f4w8k+lqr75yu9E95LyKrVPZiZByevjkx3/Gf929Xf1VGNhNZSW/axYayvqoaWmjmeXzTPDGNHc3cSdwVxfw5wr522L1+L2ljWISlctl3GdNlFVvd95kaLHfw6wr522L1+L2k/DrCvnbYvX4vaVR2c/Blj2kPEyJFjv4dYV87bF6/F7Sj8OsK+dti9fi9pOzn4MdpDxMiUhY5+HWFfO2xevxe0n4d4V87bF6/H/6p2c/BjtIeJkaLjWy4UN0o21ltrKespnkhssEgex2h0OhG5cheGtj2nuSihSgOkzfH6TKcVr7FWtBjqoi0O03sd4rh1g6FUKvtprLHeqy0V8ZZU0kzopBp0g8R1Hj2r0QVa+V3hncp6bNKKLvZNKeu5o4HxHn+WvmVvpGT2dnZvo/uVmpUcUONdUav2KZicMzyjr5HkUUx9z1YHTG48ew6HsV4YZGSxNkjc1zHtDmuB3EHgV5xk6q4HJezT8I8IFmrJedcLTpEdTvfD4h7OHYFJ1nG3Suj8zTpl+zdb+Rt5SgRc+XIREQBcG/XOks1nq7rXSCOmpYnSyOJ6ANVzVXrleZn7noKbDKGXSSo0nreaeDB4LT5zv7FvxqHfYoI032qqtyZoDN8iq8qyuvvtW4l9VKXMaT4DODW9g0XY7LsVmzDNKCyxNd3KR/PqHAeBEN7j/TtWJjdvVtuSphfvJib8krYubW3Qaxc4b2Qjh6Tv8AQunzLli0fp8kUGNU8i3n5s3HQ0sFDRQ0dLGI4IGCONg4BoGgC+yIuROl6BVO5YXxiUP0e37RVslU3lh/GJQfR7ftFWWk/uV8yDqPuWaUZ4Q869D7B+Yrf+6x/ZC88WeEPOvQ2wa+8Vv/AHWP7IU3XOkPn/BE0rrI5yIF1eX1/vVit1uOuhpqSSRp6w06fWqFLd7Fw3styme3rJnZNtNuc7X86mpX+5affu5rN2o851KzrkkYgy45FVZVVxc6G3juVNqNxlcN57B/NaLneZZpJXHvnuLj5ydVvjZttixnANnFDZ6S3VNyujudNUAaRxh7jroXHUkgaDcO1dXl12QxlTUt30Odx5wlf2lj+JaJFU28bf8APrzM6nsVLSUJd4DaenM0v+rUHsC63nbfMkfu/Cktf0c40rD2EtCplpdiW9klH5lo9Qg/Yi2Wpz2s9w4Re6sODXRUE7mnr5h0+taT5IU1rtuOXy4V9wpKV89Y1g7tM1hIawHpPlcVrfItmW02nsdXe8gjeynpo+6TGorQ92nmBOpXy2c7IMmzew+/FrrbdBSmV0Wk8rw7UcdwaR9alwxKYY8k7Fs2uZGnkWyui1Dmu4t27LcVadHZNZQeuui9pfmXJ8VqYJIvwjsz2vaWkCtjO4jzqtjeTRlzt775aWnq55/opPJqzBg/J3q0O87nj/aoqxcT/wBvob3kZO3uzr+THOy27Z5Kd0rAyWmnh53OGh75pG//ACq3rSCNQQetUFs+IXi55y7EaGSn98mzywBzpC2MujDid+mvinoWcO2T7ZbOdbdDU7umjuLW/wA3NU3PxKrbFLtEnsupGxMmyuDXA3zLhqHAOBBGoPFU7ZfNvGMOIndkobHxM8BqmDtIcNF31i5R2VULxFfLRQ17W7nFoMEnbxH+lQHpdrW8GpeTJa1CvpNNGE7fsSjxDaLWUtLH3Ohq/wDiqUAbg1xOrR5nBw8wCzHkhZK+izCtxuZ+kFxg7rECeEsfk87Sf4Quo2+bQsb2h2q0VtvgqqS50cj45YJmDexwB1DhuIBb06HfwWF7Jrk607Sser2v5gZXxscfI155jvqcVdcE7cJwsXPb7FXxRryeKD5b/cvsFKhu8aqVyZ0ZQjazbZbTtLyGglaWltfK9gPSx7i5p/hcF0+OXOosl/oLxSEd3oqhk8YPAlpB0PUeHarG8qzZ1UXJjM2tEDpZqeMR3CJg1Lox4MmnTpwPVp5CqyHcuywrY5FC+jOYyq5U2tfQv9guV2jMMfgu9oqWSMe0d1i1HPhf0scOgj6+IXfrzzxzIb3jtwFfY7lUUFQOLon6Bw8hHAjqK3FivKSyWja2K/WmiujBoDJGTDIes6at9ACpcjSLIturmvUs6dSg1tZyZapNVpmz8ozCKrRtfS3S3v6S6JsjB2g6/Usqtu2DZxcAO45RSxk9E7HxadrgAq+eJfDrBk2OTVLpJGd6oukoMvxSvIFFktnqCfFjrYyfRrqu5iljkYHxyMe08C06haHFrqjcpJ9GftERYMhFClAQpREBBREQBSoUoAeC8/8AaPv2hZJ9LVX3zl6AHgvP/aN8YWSfS1V985Xeie3LyKrVPZidDwQFZRspsNFk+0G02G4OlbS1crmyGJ2jtAxx3HzhWR+Dlgn6Td/WG+yrbJz6seXDPqV1OJZct4lR0Ktx8HLBP0m7+sN9lPg44J+k3f1hvsqP+cY/x+hu/LbvgVHClW3+Dlgn6Td/WG+ynwcsE/SLv6w32U/OMf4/Qx+W3/AqQg49Stx8HPBP0i7+sN9lPg5YJ+kXf1hvsp+b4/x+g/Lb/gdvyY9PxO2rT+0m+8ctmrpMIxm34jjkFitbpnUsBcWGV3Od3xJOp85Xdrm75qdkpLvZe0xcK1F9wREWo2BdTl9jpMkxqvslcwOhq4XRn9kngR1g712yLKbi90YaTWzPPHJLLW4/kFbZbgwsqKOYxv3aa6cHDqI0Pasm2M5a/DM7ormXkUkh7jVtHTG7iezcexbb5XmF6x0uaUMW9ulPXc0dHiPPbu7Qq3grsMeyOZj8+/kzmroSx7uXd0PRqnljnhZNE9r45GhzHNOocDvBX7Wm+S1mnv8A4cbDWS86utIDG6ne+E+Cezh6FuRcnfU6bHB9x0VNitgpLvCIi1Gw4GRXWksdjrLvXSCOnpYnSvJ8gHBUJzS/VWT5PX3yscTLVSl4BPgt8VvYNFvnld5oWRUuF0U29+lRW809HiNPbv7Aq2jrXS6RjcEO1fV/YotRv458C6Iy3ZLiUuZZ1QWcNPubn91qnDxYm7z6eHar2UsEVNTRU0DGxxRMDGNA0AAGgC1JyXcJ/B3Dvfysi5twuoDxqN7IfFHbx9C3B0qr1PJ7a3ZdET8Cjs6931YCIiricFUzlh/GJQ/R7ftFWzVTeWF8YlD+4N+0VZaT+5XzIOo+5ZpRnhDzr0Px/wDMVB+6x/ZC88WeEPOvQ6wfmK3/ALtH9kKbrnSHz/giaV1kc5YTt3mdBsjyORh0PuXT0uA/qs2WGbb6Z1VsnyKFg1d7jLv4SD/RUtHvY+aLW73cvIooDqCdFa/ZrsHw6Gz0V0vTZrxUzwtl5sriyJuo10DRx7SVVAbxorU7L9veLy2mitOQRy2mogibCJtDJC/Qaa6je3tGnWul1Tt+Bdlv8diiwOy432nyNyWex2az04p7Va6OiiHiwQtYPqC7DRcK0Xe13imFTarjSV0J8eCZrx9RXO1XLS335l/HbbkYLt9cWbIMicDv9zAf62rHOSX8UkJ6TVzfaWR7e2l+yLIgBr/wwP8Arasa5JZ/+k8Y+TWTfaU6P7J/9v4Isv3S8jb2inRAh4KATCn2z5xZyqSNd3vzWD/TKrgqoGzxpk5UpI6LvWO/0yq3zeG9Weqe1D/qiv0/2ZeYIBGhGoXSZFiGM5DCY71Y6Gs1GgdJCC5vmdxHYu8XRZNl+MY3C6S93uioy0a9zfKDIfMwauPYFXw49/0dSbPh2/V0K+7fNjGPYvi8+T4/PU07YZWNkpJHd0Zo46d6T3w3npJWh6KQ09VDMw6Ojka4HrB1W7tuu2m25bYJ8YsNBK6klka6Srn70u5rgRzWjo1HE+haSt8Lqmvp6Zg1dLK2MDykkBdXg9sqH23X4+BzuX2bt/0uh6JUx51PGfKwfyX0XzgHNgjb5GgL6LkTpF0Ic0OaQ4Ag7iCtMbTtgFgyKaW5Y7K2y3B+rnRtZrTyHrb4pPlG7qK3Qi2032Uy4oPY8W0wtW00UbyjZHn2Oveauwz1cLTunoh3dhHl0b3wHnAWEzRyU8himY6ORu4scNCOwr0aXW3ew2S7x9zulpoa1nyZ4GvH1hW9WtyS2nHcrLNKi/YkeeZdqo0V3bpsX2a3BxdJjNPAT+jSPhA7GEBY1X8nHBpyTTVd3o/IGTtcB/E0lS4azQ+qaI8tMuXTYqS3VvAkeZcy33S52+TulDcKqlf8qGVzD9RVhrlyY4Xam25ZJH5BUUgf9YcP5LFbpycM2pw51DX2itaOAMj43HsLSPrW+Oo4s+svqaXh5Ef7TEbLtc2h2jminyesmaPFqiJwR5O/BWxMX5S92ge2PI7FTVcfAy0jjG8Dy6HUH6lrPINl2fWJpkrsYrnRDf3SnaJ26eXvCSO3RYc9pY4te0tc06EEaEFeni4uQt0k/L/4YV+RS+ba8y9OA7TMQzVoZaLk1lXpqaOoHc5h5hwd/lJWZrzkp5paedk8Er4pWEOY9h0LSOBBVnuTvtjqL3VRYnlU4fXOHNoqx24z6eI/9ryHp8/GnzdKdKc6+aLPF1BWPhnyZv1ERU5ZkIiIAFKgKUAPBef+0b4wsk+lqr75y9ADwXn/ALRvjCyT6WqvvnK70T3kvIqtU9mJ3/J6+OTHf8d/3b1eFUe5PXxyY7/jv+7erwLxrXv15HvTPdPzJREVOWQRFCAlFClAEREARQpQBERAddk1opL9YK2z10YfT1cLong9Y49ioPl1iq8ayWusdc0iaklLNdPCb4ru0aFehKr3yuML90UNNmdDD+Vp9IK3QcWE964+Y7u1W2k5PZW8D6S+5XajRxw411RpTZFlsuGZ1Q3cOd7mLu5VTB40Ttx9HHsV6qWeKppoqmCRskUrA9j2nc5pGoK86CdFbLkqZqb7icmO1svOrrVoI+cd74Dw9B3ehTNZxt0rl3dSNpl+z7N95updZlV6o8ex6uvVc8MgpIXSO69BuHnJXZaKtvK6zbnS02FUUu5ulRW809PiMP8AP0KlxaHfaoFnkXKmtyND5VeqvI8jrr3XOLp6uYyHf4I6G+YDQLIdi+JSZlntFbSwmjid3erd0CNp4dp3LDW8VcXk0YUMYwltyqoebcbqBM/Ub2R+I3+vaumzr1jUbR69EUWJU77efmzacEbIYmQxMDGMaGtaBuAHAL6Ii5E6QIihASqm8sL4xKD6Pb9oq2SqbywvjEofo9v2irLSf3K+ZA1H3JpVnhDzr0OsH5it/wC7R/ZC88Wnvh516G2D8xW/91j+yFN1zpD5/wAEXSusvkc5cHIaJtzsNfbnDdVU0kP8TSFzghVCns9y4a3Wx50VtPJSV09LI0tfDI6NwPEEHRWX2LYjhm0fZbSsvVqhfcKBzqV9RD+TmAG9mrhvPekcdQtZ8pTFjj20qqq4oy2kug91REDdzj4Y9OvpXN5MGasxzNzaK2UMobsBFqTuZMPAPbvHoXU5Tlfiq2t81z/yc/QlVkOE1y6GdXjk7VtBUmrw7LqilkHgMqAWuH/mM0+yuB+D/KNx53Nobw66Mb0iqjn1H/nAFWTUqjWoWvlNKXmi1eFX/a2vJlWsvzLbTLitxtORYoXUU0DmVE/uB2rG8S7nMPNGmnHguk2RbU8kw3GH223YyLpRidzzNzJNzjpqNW7lazL6U1uJ3ejA1M9FNGPOWELSXI0rGvseQWt2hMNY2UA+Rzeb/tUuGTXPHk3WuTXIjTonG6KU3zTOB8Iy/tPf4OAf8d4/2L9t5RWRSDSHBC53VLI7+TVYruMXTGz0Lj3B8VHQVFUWMDYYnSE6dABKi/iMd/8Ai9WSHTcufaehR7EMlv8ATbTnZPZLOa+6vnmnbSNhfLvfqD3re+3c5bYlzPlC3vvaDGn24u4FtC2PT/8AcSsc5JsZq9rlZVPGvc6GZ2vWXs/91bdTtQyYV2qPAnsl1IuHRKdbfG1z7itH4B7ecl0F5yV9BE7w2Pri0af3IhzSu9xzk22mORs+S3+suL+JjgaImHygk6uPYQt9aL5VVRDSU0tTUSNihiYXyPcdA1oGpJ7FAeoXPlDaPkiYsOpc5c/MrByobbjWJ2eyYrjtspqLur3VdR3Md+4NHNYXOO93F/E9C1psatbrztRx+ha3nAVjJ3+Tmx/lDr/Dp2qNreWuzTPLhegXe5i/uVK0+LE3c308T1kra3I8xZ0tzuWWzx/k4Ge5KYkcXHRzyPMA0dpV428bC3m+e3qyoSV+VtFct/RFmgpUBSuVOiCLG85zfHMLpIai/wBe2n7vIGRxtHOkdqdC4NG/mjiT/XQLv6aeKpp46inkZLFI0PY9h1a5p3gg9IXpxkkm1yPKkm9k+Z9UUKV5PQREQBFClANNdxWGbQdmuKZpSPbc7dHFWFukdbA0MmYejf0jqOoWZovUJyg+KL2Z5nCM1tJblB9pOGXPBsnmstx0kAHdKedo0bNGeDh5D0EdB7CugoqieirIaumkdFPDI2SN7ToWuB1BCsly0aOI2jHrgAO7MqJYdektc0OP1tCrNr5V2OFe8ihSl1OayalTa4o9A8EvseS4far7HoPdlM2R4HBr9NHDscCOxd2tX8l2R79jVra46hks7W+burj/AFK2guRvgoWyiu5s6OmTlXGT8CCiFFqNgUqApQA8F5/7RvjCyT6WqvvnL0AK8/8AaN8YWSfS1V985Xeie3LyKrVPZiZByevjkx3/ABn/AHb1eAKj3J7Om2PHidw7u/7t6u+Hs+W30rxrPv15HrTH/pvzP0i/PPZ8tvpTns+W30qo2LLdH6Rfnns+U30pz2fLb6U2G6P0i/PPZ8tvpTns+W30psxuj9Ivzz2fLb6U57Plt9KbDdH6RAdRqEWDIREQELh3y20t4tFXa66MSU9VE6KRp6QRouaiJ7PdGGt+TPPzOsdq8Uy24WGsB59NKQxxHhsO9ru0Ln7KMqnw3OKC9Rl3cGv7nUsB8OJ25w/r2LfHK4wo19mp8woYtaih/JVfNG90JO53+U/USqwDcNV1+Lasyj9XkzmsiDx7uXyL/wCRZNbbPh1Rk0k7X0UdN3eNwPh6jVoHn1CoXkl1q77f628Vzy+orJnSvOuump3DzAaDsWR3faBeLjs7t2FzOPuWjmdIZOdve3xGHqadT6PIsRDS7cBqSten4P4ficuv8GzMy+22S6fyZ1sIxB+Y59SUksZdQ0pFRVnTdzGnc3tOgV32NaxgYxoa1o0AHQFrLk4YSMSwWKpqoubcrnpPOSN7W6d4zsG/tWz1Sajk9vdy6LkWuDR2Ve76sBCiKvJoREQBVM5YXxiUP0e37RVs1UzlhfGLQ/R7ftFWWk/uV8yBqPuTSrPCHnXodYPzFQfu0f2QvPJvhBeh2P8A5ht/7rH9kKdrn9nzIuldZfI52iIi58uTXHKCwY5rg8jaOMOulATPSacX7u+Z2j6wFSnSSGfQ8+OWN3mLXA/zXo6VWzlLbKJGzT5njlLzmO1fcaeNu9p6ZWjyeX0+XS60rMUH2M+j6FVqOM5f6kOveZ3ye9pkOYWGO03Kdjb5RRhrwToahg3CQdfl6/OtrhedtpuddZ7lBcbbVSU1XTvD4pYzoWn/AOdCtVse262nI2Q2nJ5IbXd9zWyuPNgqD1E+C7qPYehedQ06VcnZWt19j1h5ymlCzqboe0OYWkagjQhVp5NIdj+2TLMZf3vODwAekxSEfyerLAgjUEEHgq2bRXDBeUva8gP5OjuRY6Q8G6PHc36nqPfKLh/rU6/FfY35X6XCzwf3LJrFtrlcLbsyyKsLuaRQSsaf2njmD63BZQwhzQ4EEEag+Vai5WV4bb9mIt4d+UuNUyLm68WN74n0hvpWjGh2l0Y/E3Xz4KpS+BgHIsoC+8ZDcnj/AKuGGFp63FxP8grPBaZ5Itp9w7N5ri9mjrhWPkaektbowfW0+lbhq6mno6aSpqp4oII2lz5JHBrWgdJJ3ALdqE+PJlt5GrCjw0R3Pqq4cqTabG+CXCLDUhxJ0uc8btw0/wCSD9r0eVNs+3uKSKosODzOPOBZNcwNN3SIva9HlVdmMnqqlrGNfNNK8BoALnPcTwA4kkqx03TnurbeXgiFnZqa7Os++O2ivv18o7NbITLV1cojjb0b+JPUBqT1BX0wPG6PEsToLDRAFlNGA9+mhked7nHrJJK15yd9lbcPt/v7eoWm+1bNAw7/AHLGd/N/vHpPZ59wKNqeYr58EPZXqSMDGdUeOXVgLCNtGczYFiLrtT2yWunkf3GI6fkonEbnSHiB1dJ3ahZuuJd7dRXe2VFtuVNHU0lQwxyxPGocCq2txjNOS3RNsUnFqL2Z5/5Rf7tk14mu15rJKqrmOrnOO5o6GtHAAdAC3Hyc9rrbAIsVyipItbjpR1Tz/wBmJ8R37B6D4vm4Yttq2T3HA7g+to2yVdgmf+RqNNTCTwZJ5D5DwPn3LWWvQF1zroy6Nl0+xzfaW49u76no3FIyWJssT2vY8BzXNOoIPSCv2qVbKdsOSYO6OhkPvpZgd9JM86xj/wAN3i+beOrpVmMJ2uYPlUcbKa7R0NY7TWlrSIn6+QEnmu7CVzmTp91D6brxLujNrtXXZmeooaQRqCCDwIUqCTAiIgCLrb9frLYaQ1V6ulHb4R41RKGa9Q14nqC0TtT5QtMKaa2YMx8krwWuuMzOa1nXGw7yet2nmKkUYtt72gjRdkV0reTMf5XuU01xya341Rytk97GOkqS06gSv00b5w0a/wCZaL5uo3cVNRJLPUyVE8r5ZZXl8kj3Eue4nUkk8SSs62H4PU5xmcFM6J3vXSubNXy6bgwHczXyu009J6F1dcYYdGzfJHPTlLJt3XVlqdhFnksmyawUcrS2V9P7oeCN4Mji8A9ejgOxZwoY1rGBjGhrWgAAcAFK4+ybnJyfedNCPBFR8CCiFF4PQUqFKALz/wBou/aFkn0tVffOXoAtCZDycae73+43Y5ZLCa2qlqDH7hB5nPeXaa8/fpqrTS8mvHnJ2PbcgZ9E7opQRV0ag6gkFfrukny3elWS+DDTfPCX1Ae2nwYaf54y+oD21cfmmK+/0ZV/gMjwK2d0k+W70p3ST+0d6VZP4MFP88ZfUB7aj4MFP88ZfUB7afmmL4+jM/gcjw9St3dH/Ld6UMkny3elWR+DBT/PGX1Ae2nwYab54y+oD20/M8Tx9GY/A5Hh6lbu6SfLd6U7pJ8t3pVkfgw03zwl9QHtp8GCm+eEvqA9tPzPE8fRmfwOR4epW/uj/lu9KCWQeO70qyPwYaf54y+oD20+DDTaEfhhL6gPbT8zxPH0Zj8BkeHqbh2THXZnjp11/wCj4vshZQuqxK0CwYzbrKJzUCip2wiUt5vP5o01036LtFys2nJtHQVpqKTJREXk9hEUIDj3Whprlbai31kbZaeojdHIwjcWkaFUM2kY1U4hmVfYagO5sMmsDz48R3td6PrBV+1rfbDsmt20Oeiq3XB1trKUFhmZCJO6MPikajgf6qx03MWPNqXssg52M7opx6opXoVsbk94c7Ls+p21ERdbqDSoqiRuOh71vafq1W0Pgx02n/3fL6gPbW09kuz+37PbDLbqWodWTzy90nqXR8wv8g01OgHnVnl6pU6mqnzZAx8CztE7FyMzAAAA3AcApUKVzZehECIAiFQgJVTeWD8YlB9Ht+0VbFar2ubHYdoGQQXaS/PoDFAIe5tphJroSddecPKpun3QpvU5vkRM2qVtXDHqU5YO+HnXobj/AOYrf+6x/ZC0N8GOnBGmYS7v/wAAe2rAUEHuWhgpQ/n9xibHztNNdBpqpWqZdWRw9m99tyPp+PZS5ca6n3REVQWYUOaHNLXAEEaEHpUogK67bdgxqZZ8gweFrZXEvntoOgcekxdAP7PDyeRVxq6Spo6qSmrKeWnqInFr4pWlrmkdBB3gr0YWI59s7xXNYSLzbm+6Q3RlXD3kzP8AN0jqOo6lcYeqyqXDbzXqVeTpyn+qvkyp+CbXs0xBjKelrxW0LNwpKwGRjR5GnUOb5gdOpdttf2p2naNjVHFVWOot15opedFJHIJInNcNHAk6EcARuPBd7mXJvySie+fGrjTXWDi2GY9xmHVr4J8+rVrC8YDmtme4XLF7tCG8XtpnPZ/G3Vv1q0h+DumrINJ/QgS/E1RcJb7fUsNst27YszDKGlyy4TUt0pmdxkd7nkkEobuD9Wg7yOPXqtVcpPaBb83yOijsk75rXQQkMe6NzOfI7e46OAOmgaOHQVq6UOgcWTNMbhxDhoUggnq5AymhlneeDY2lxPYF6qwKKrO1i/8ABieXbZDs2b3tG323Yvhtux7GMelmfSUzYjUVrwxpfp3zuY3UnU6nwgtYZ5tCyvNJD793SR9OHaspYvycLf8AKOPnOp61+7Bsvz+9uaKHFbixjv8AmVMfcG6eXWTTXs1W3MH5Nk5dHUZfeGMbxNLQbyeoyOG7sHatXFhYrcns39We9sq9KK6fRGg8dsd3yG6xWuy0E1bVycGRt4Dyk8GjrO5Ww2JbF6HDhFeb66KvvmmrNBrFTa9DNeLv2vRp07GxPFrBitvFDYbZBRReMWN1e8+VzjvcfOV3KqszU53rhhyiWONgRq/VLmwiIqssAiIgPhXUlLX0ctHW08VRTzNLJIpGhzXtPEEHiFW3axyeqmCWW7YKTNAdXPtsj+/Z/huPEfsnf1ngrMqFIx8qzHlvBmi/HhctpI87LjQ1duq5KOvpZ6WpjOj4poyx7T1g7wuNziOC9AsqxPHMopfc9/s9JXsA0a6Rnfs/uuHfN7CFp/KOTRYKpzpcdvlZbCd4inYJ4x1De1w7SVfU6zVJbWLYqLdMsi94cyu1jy/KrHzRaMhudGxvCOKpcGfw66H0LLqPbjtPp2hn4R91A/taOFx9PM1XfXXk5Z1SkmiqbRXs6OZO5jz2Obp9a6Cq2IbToddMZMnWysgP+9SO1wrebcWaOzyq+STOTJt52mOboL3Aw+UUUP8AVq6W7bV9otzYW1GW3Fgdx9zuEH3YauSzYvtQe7QYnOPPVQD/AHrtrZsB2kVTgJ7fQ0IPE1FY0gfwc5FLBhz/AE+g2ypePqavrKmqrah1RW1M1TM7wpJpC9x85O9fMHTirEWHky1by11+yWGNvjR0UBcT5nu00/hK2phux3AsXeyoprQK6rZvFRXHuzgfKAe9aesALVZquPWtoczZXp10/a5Fb9l2x3JczmhqqiCS1Wc6F1XOzR0jf/Dad7vPw6zwVtsKxay4hYorPY6UQU7N7nHe+V3S956Sf/YaBd0AANANFKosvOsyX+rkvAt8bEhQuXXxCIihkogohRAApUKUAREQBERAEREAREQBERAEREBClEQBERAFClEAREQBQpRAQpREAREQEJopRAEREAUKUQBERAEREBClEQBCERAfN8MT/DiY7ztBUsijYNGRtaOoL9os7sxsiNFKIsGQiIgCIiAIiIAiIgCIiAKFKICNFOiIgCIiAhSERAEREBBRSUQEKVClAEREARECAIiIAiIgCIiAIiIAiIgCIiAIiIAihSgCIiAIiaoAiBEAREQBFClAEREAREQBERAEREAREQBERAERAgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAFEKICBxUoiAIiIAiIgCIiAKCiICUREAREQAIiIAiIgCFEQBERAE6URAAnQiIAOCIiAg8UREBKIiAJ0oiAhSiIAiIgIUoiAIiIAiIgCBEQBERAEREAREQAqAiICUREAKIiAJ0oiAIiIAUREAREQEFERAf/2Q==";

const CALL_LIST = [
  { id:1, name:"Angela Torres", addr:"5520 Timber Creek Dr, Conroe", phone:"(936) 555-0411", installed:"2019-06-18", shingle:"GAF Timberline HDZ", sqft:2050, hail:4, propValue:295000, score:78, street:"Timber Creek Dr" },
  { id:2, name:"Charles Washington", addr:"1122 Pecan Grove Rd, Conroe", phone:"(936) 555-0718", installed:"2020-04-20", shingle:"GAF Timberline Ultra HD", sqft:2800, hail:3, propValue:425000, score:74, street:"Pecan Grove Rd" },
  { id:3, name:"Marcus Webb", addr:"7210 Lake Forest Dr, Willis", phone:"(936) 555-0295", installed:"2019-09-10", shingle:"CertainTeed Landmark Pro", sqft:2400, hail:3, propValue:355000, score:72, street:"Lake Forest Dr" },
  { id:4, name:"Tony Russo", addr:"2200 Post Oak Blvd, Conroe", phone:"(936) 555-0912", installed:"2019-12-01", shingle:"CertainTeed Landmark", sqft:1800, hail:2, propValue:285000, score:71, street:"Post Oak Blvd" },
  { id:5, name:"Sandra Collins", addr:"3301 Magnolia Bend, Conroe", phone:"(936) 555-0334", installed:"2020-11-05", shingle:"GAF Timberline HDZ", sqft:2100, hail:3, propValue:310000, score:69, street:"Magnolia Bend" },
  { id:6, name:"David Chen", addr:"4418 Willowbrook Ct, Huntsville", phone:"(936) 555-0523", installed:"2021-02-14", shingle:"Owens Corning TruDef", sqft:2600, hail:2, propValue:340000, score:67, street:"Willowbrook Ct" },
  { id:7, name:"Patricia Dunn", addr:"4901 Stone Creek Ct, Conroe", phone:"(936) 555-0583", installed:"2020-02-22", shingle:"GAF Timberline HDZ", sqft:2200, hail:2, propValue:320000, score:66, street:"Stone Creek Ct" },
  { id:8, name:"Jorge Reyes", addr:"1189 Woodland Hills Dr, Willis", phone:"(936) 555-0374", installed:"2019-04-15", shingle:"CertainTeed Landmark", sqft:1950, hail:3, propValue:275000, score:70, street:"Woodland Hills Dr" },
  { id:9, name:"Linda Foster", addr:"6680 Spring Oaks Ln, Conroe", phone:"(936) 555-0721", installed:"2020-08-03", shingle:"Owens Corning Duration", sqft:2350, hail:2, propValue:345000, score:65, street:"Spring Oaks Ln" },
];

const REPLY_CONTACTS = [
  { id:20, name:"Sandra Collins", addr:"3301 Magnolia Bend, Conroe", phone:"(936) 555-0334", installed:"2020-11-05", shingle:"GAF Timberline HDZ", sqft:2100, hail:3, propValue:310000, score:69, street:"Magnolia Bend" },
  { id:21, name:"Karen Mitchell", addr:"6012 Cypress Hollow, Spring", phone:"(936) 555-0841", installed:"2021-05-12", shingle:"Owens Corning Duration", sqft:1900, hail:2, propValue:288000, score:52, street:"Cypress Hollow" },
  { id:22, name:"David Chen", addr:"4418 Willowbrook Ct, Huntsville", phone:"(936) 555-0523", installed:"2021-02-14", shingle:"Owens Corning TruDef", sqft:2600, hail:2, propValue:340000, score:67, street:"Willowbrook Ct" },
  { id:23, name:"Robert Tran", addr:"2281 Elm Trace Ln, The Woodlands", phone:"(281) 555-0194", installed:"2022-01-08", shingle:"CertainTeed Landmark", sqft:2100, hail:1, propValue:410000, score:48, street:"Elm Trace Ln" },
];

const REPLIES_INIT = [
  { id:1, cid:20, msg:"Yeah schedule me for next week if possible", time:"2h ago", done:false },
  { id:2, cid:21, msg:"How much is the annual plan?", time:"5h ago", done:false },
  { id:3, cid:22, msg:"Not right now, maybe after summer", time:"1d ago", done:false },
  { id:4, cid:23, msg:"Yes I'd like a free inspection", time:"1d ago", done:false },
];

const CAMPAIGNS_INIT = [
  { id:1, name:"Storm Season Prep 2026", cat:"existing", status:"active", audience:1847, sent:1420, opened:710, replied:142, enrolled:34, channels:"MMS + Email", template:"Hey {name}, this is Lifeline Roofing. That\u2019s your roof \u2014 {age} years in with {hail} hail events. Storm season is here. Reply YES to schedule a free check." },
  { id:2, name:"5+ Year Roof Check-Up", cat:"existing", status:"active", audience:2134, sent:986, opened:412, replied:89, enrolled:22, channels:"MMS + SMS", template:"Hey {name}, your roof at {address} is {age} years old with {hail} hail events. A $200 fix now prevents a $15K replacement. Reply YES." },
  { id:3, name:"Re-Engage: No Contact 6mo+", cat:"existing", status:"completed", audience:1563, sent:1563, opened:641, replied:112, enrolled:18, channels:"Email", template:"Hey {name}, it's Lifeline Roofing. We installed your roof at {address} and wanted to check in." },
  { id:4, name:"Montgomery County Outbound", cat:"new", status:"active", audience:3200, sent:1800, opened:540, replied:67, enrolled:12, channels:"MMS", template:"Hi {name}, Lifeline Roofing here. Your roof at {address} may be due for a check-up. Free 30-min inspection \u2014 reply YES." },
  { id:5, name:"Spring/Woodlands Mailer", cat:"new", status:"draft", audience:1500, sent:0, opened:0, replied:0, enrolled:0, channels:"Email", template:"Hi {name}, your home at {address} is in our service zone. Free inspections this month." },
  { id:6, name:"Huntsville Expansion", cat:"new", status:"active", audience:1100, sent:620, opened:186, replied:28, enrolled:5, channels:"MMS + Email", template:"Hey {name}, Lifeline Roofing now services Huntsville. Free inspection. Reply YES." },
];

const AT_RISK = [
  { name:"Greg Palmer", plan:"Annual", issue:"Checkup 45 days overdue", risk:"high", score:92, addr:"4410 Birch Hollow, Conroe", phone:"(936) 555-0219", roofAge:"6.1", hail:3, detail:"Annual inspection was due Feb 18. Two follow-up texts sent, no response. Last hail event was 3 months ago. Roof is 6.1 years old with 3 recorded hail events. High probability of undetected damage accumulating." },
  { name:"Diane Murphy", plan:"Semi-Annual", issue:"Renewal in 8 days, no response", risk:"high", score:87, addr:"2205 Elm Park Dr, Willis", phone:"(936) 555-0482", roofAge:"5.4", hail:2, detail:"Semi-annual plan expires Apr 11. Renewal reminder sent Mar 20 and Mar 28 \u2014 no reply to either. If she churns, that\u2019s $25/mo lost. Roof is 5.4 years with 2 hail events. Worth a phone call." },
  { name:"Tom Blake", plan:"Annual", issue:"No contact in 120 days", risk:"medium", score:71, addr:"8830 Oakmont Ct, Conroe", phone:"(936) 555-0655", roofAge:"3.8", hail:1, detail:"Last contact was Dec 5. No inspection scheduled, no outreach opened. Roof is newer at 3.8 years with 1 hail event, so damage risk is lower, but engagement is dropping. Re-engage before renewal." },
  { name:"Rachel Kim", plan:"Annual", issue:"Checkup 30 days overdue", risk:"medium", score:68, addr:"1190 Cypress Bend, Spring", phone:"(281) 555-0337", roofAge:"4.2", hail:2, detail:"Annual inspection was due Mar 4. One reminder sent, opened but not replied. Roof is 4.2 years, 2 hail events. Moderate urgency \u2014 schedule via CRM auto-text." },
  { name:"Steve Ortiz", plan:"Semi-Annual", issue:"Declined last inspection", risk:"high", score:84, addr:"6601 Pine Valley Rd, Willis", phone:"(936) 555-0518", roofAge:"5.9", hail:3, detail:"Actively declined the last scheduled inspection on Feb 22. Reason unknown. Roof is 5.9 years with 3 hail events \u2014 this is a roof that needs eyes on it. Rep call recommended." },
  { name:"Nancy Chen", plan:"Annual", issue:"Payment failed, 2 retries", risk:"high", score:89, addr:"3320 Magnolia Trace, Conroe", phone:"(936) 555-0773", roofAge:"4.8", hail:2, detail:"March payment failed. Two automatic retries also failed. Card likely expired. If not resolved by Apr 10, membership lapses. Contact to update payment method." },
  { name:"Bill Hawkins", plan:"Semi-Annual", issue:"No contact in 95 days", risk:"medium", score:63, addr:"7745 Cedar Run Ln, Huntsville", phone:"(936) 555-0891", roofAge:"3.2", hail:1, detail:"Last interaction was Jan 2. Newer roof with low hail exposure, so damage risk is minimal. But 95 days without contact is a churn signal. Light-touch email recommended." },
];

const DUE_THIS_MONTH = [
  { name:"James Patterson", date:"Apr 15", type:"Annual inspection", phone:"(936) 555-0142", addr:"2841 Oak Ridge Dr, Conroe", roofAge:"4.1", hail:2 },
  { name:"Robert Nguyen", date:"Apr 22", type:"Semi-annual check", phone:"(936) 555-0287", addr:"9102 Pine Hollow Ct, Willis", roofAge:"4.7", hail:1 },
  { name:"Maria Davis", date:"Apr 28", type:"Post-storm follow-up", phone:"(281) 555-0198", addr:"1547 Lakewood Ln, Spring", roofAge:"3.2", hail:0 },
  { name:"Kevin Hall", date:"Apr 10", type:"Annual inspection", phone:"(936) 555-0362", addr:"5580 Briarwood Ln, Conroe", roofAge:"5.3", hail:2 },
  { name:"Amy Lawson", date:"Apr 18", type:"Post-storm follow-up", phone:"(936) 555-0744", addr:"2014 Creekside Dr, Willis", roofAge:"4.0", hail:3 },
  { name:"Frank Gutierrez", date:"Apr 25", type:"Semi-annual check", phone:"(936) 555-0199", addr:"8801 Sunset Ridge, Huntsville", roofAge:"3.6", hail:1 },
];

const CRM_SLOTS = [
  { id:1, label:"Tuesday, Apr 8", time:"9:00 AM - 9:30 AM" },
  { id:2, label:"Wednesday, Apr 9", time:"2:00 PM - 2:30 PM" },
  { id:3, label:"Friday, Apr 11", time:"10:00 AM - 10:30 AM" },
];

function roofAge(d) { return ((Date.now() - new Date(d).getTime()) / (365.25*24*3600000)).toFixed(1); }
function pct(a, b) { return b > 0 ? (a / b * 100).toFixed(1) : "0"; }

function FadeIn({ children, delay = 0 }) {
  const [v, setV] = useState(false);
  useEffect(() => { const t = setTimeout(() => setV(true), delay); return () => clearTimeout(t); }, [delay]);
  return <div style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(8px)", transition: "all 0.5s cubic-bezier(0.25,1,0.5,1)" }}>{children}</div>;
}
function Typer({ text, speed = 8, onDone }) {
  const [s, setS] = useState("");
  const i = useRef(0);
  useEffect(() => { setS(""); i.current = 0; const iv = setInterval(() => { if (i.current < text.length) { i.current++; setS(text.slice(0, i.current)); } else { clearInterval(iv); onDone && onDone(); } }, speed); return () => clearInterval(iv); }, [text]);
  return <span>{s}<span style={{ opacity: s.length < text.length ? 0.3 : 0, color: T.accent }}>|</span></span>;
}
function RoofThumb({ id, size = 52 }) {
  const s = id * 7;
  const bg = [((s*13)%30)+30, ((s*17)%20)+50, ((s*13)%30)+30];
  const rf = [((s*11)%40)+120, ((s*7)%30)+100, ((s*3)%30)+75];
  return (
    <div style={{ width: size, height: size, borderRadius: 12, overflow: "hidden", flexShrink: 0, position: "relative", background: `rgb(${bg[0]},${bg[1]},${bg[2]})` }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${40+(s%30)}% ${35+(s%20)}%, rgba(${bg[0]+30},${bg[1]+30},${bg[2]+20},0.5), transparent 70%)` }} />
      <div style={{ position: "absolute", top: `${(s*5)%8+28}%`, left: `${(s*3)%15+18}%`, width: `${(s*7)%16+48}%`, height: `${(s*11)%10+32}%`, background: `rgba(${rf[0]},${rf[1]},${rf[2]},0.5)`, borderRadius: 2, transform: `rotate(${(s%10)-5}deg)` }} />
      {[0,1].map(i => <div key={i} style={{ position: "absolute", left: `${(s*(i+2))%30+(i*45)+5}%`, top: `${(s*(i+3))%25+(i*40)+10}%`, width: (s*(i+1))%12+12, height: (s*(i+1))%12+12, borderRadius: "50%", background: `rgba(${40+(s*i)%30},${70+(s*i)%30},${40+(s*i)%20},0.4)` }} />)}
    </div>
  );
}
function RoofHero({ c, h = 220 }) {
  const s = c.id * 7;
  const bg = [((s*13)%30)+30, ((s*17)%20)+50, ((s*13)%30)+30];
  const rf = [((s*11)%40)+120, ((s*7)%30)+100, ((s*3)%30)+75];
  const a = roofAge(c.installed);
  return (
    <div style={{ width: "100%", height: h, borderRadius: 16, overflow: "hidden", position: "relative", background: `rgb(${bg[0]},${bg[1]},${bg[2]})` }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 55% 45%, rgba(${bg[0]+40},${bg[1]+40},${bg[2]+30},0.5), transparent 65%)` }} />
      <div style={{ position: "absolute", top: "35%", left: "28%", width: "44%", height: "30%", background: `rgba(${rf[0]},${rf[1]},${rf[2]},0.5)`, borderRadius: 3, transform: `rotate(${(s%8)-4}deg)`, boxShadow: "3px 3px 12px rgba(0,0,0,0.3)" }} />
      {[{x:"12%",y:"18%",sz:55},{x:"75%",y:"65%",sz:42},{x:"5%",y:"72%",sz:35},{x:"85%",y:"22%",sz:28}].map((t,i) => <div key={i} style={{ position: "absolute", left: t.x, top: t.y, width: t.sz+(s*i)%15, height: t.sz+(s*i)%15, borderRadius: "50%", background: `rgba(${40+(s*i)%30},${75+(s*i)%25},${40+(s*i)%20},0.35)` }} />)}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 16px 12px", background: "linear-gradient(transparent, rgba(0,0,0,0.65))" }}>
        <div style={{ fontSize: 15, color: "#fff", fontWeight: 600 }}>{c.addr.split(",")[0]}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>Google Maps Satellite</div>
      </div>
      <div style={{ position: "absolute", top: 12, right: 12, display: "flex", gap: 6 }}>
        <div style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: "#fff", fontWeight: 600 }}>{a} yr</div>
        <div style={{ background: c.hail >= 3 ? "rgba(255,59,48,0.7)" : "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: "#fff", fontWeight: 600 }}>{c.hail} hail</div>
      </div>
    </div>
  );
}

/* ── Opener ── */
function Opener({ onStart }) {
  const [p, setP] = useState(0);
  useEffect(() => { const a = setTimeout(() => setP(1), 2800); const b = setTimeout(() => setP(2), 5600); return () => { clearTimeout(a); clearTimeout(b); }; }, []);
  const sl = [["Your reps aren't following up.", "4,200 past customers generating $0."], ["Every roof is aging.", "First company to reach them wins."], ["Automated outreach.", "Recurring revenue on autopilot."]][p];
  const colors = [T.red, T.orange, T.accent];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", textAlign: "center", padding: 40 }}>
      <FadeIn key={p}>
        <div style={{ width: 6, height: 6, borderRadius: 3, background: colors[p], margin: "0 auto 32px" }} />
        <div style={{ fontSize: 50, fontWeight: 700, color: T.text, letterSpacing: -2, lineHeight: 1.15 }}>{sl[0]}</div>
        <div style={{ fontSize: 50, fontWeight: 700, color: T.mute, letterSpacing: -2, lineHeight: 1.15, marginTop: 4 }}>{sl[1]}</div>
        <button onClick={onStart} style={{ marginTop: 48, background: T.accent, color: "#fff", border: "none", borderRadius: 980, padding: "14px 44px", fontSize: 17, fontWeight: 600, cursor: "pointer" }}>See the Platform</button>
      </FadeIn>
    </div>
  );
}

/* ── Storm View ── */
function StormView({ onBack }) {
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);
  function deploy() { setDeploying(true); setTimeout(() => { setDeploying(false); setDeployed(true); }, 2200); }
  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.accent, fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0, marginBottom: 24 }}>{"\u2039"} Dashboard</button>
      <FadeIn><div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #2d1b3d 50%, #1a1a2e 100%)", borderRadius: 20, padding: "32px 28px", marginBottom: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,59,48,0.15)", filter: "blur(40px)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: T.red, letterSpacing: 1, marginBottom: 8 }}>STORM ALERT</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: -0.5, lineHeight: 1.2 }}>Severe storms hit Montgomery County</div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>Hail up to 1.5" · 2,847 customers in affected area</div>
        </div>
      </div></FadeIn>
      <FadeIn delay={40}><div style={{ background: T.card, borderRadius: 16, padding: 24, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: T.text, lineHeight: 1.3, marginBottom: 12 }}>Free post-storm check-up. Find the small crack before it becomes $10K.</div>
        <div style={{ fontSize: 14, color: T.sub, lineHeight: 1.6 }}>Every message offers a free 30-min inspection. The upsell: maintenance members get this after every major storm + annual inspections. Storm creates urgency. Check-up opens the door. Plan locks in recurring revenue.</div>
      </div></FadeIn>
      <FadeIn delay={60}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 10 }}>MMS MESSAGE</div>
        <div style={{ padding: "14px 18px", background: T.bg, borderRadius: 12, fontSize: 14, color: T.text, lineHeight: 1.65, whiteSpace: "pre-wrap" }}>{"Hey {name}, a severe storm just hit your area. Even if everything looks fine, small cracks and lifted shingles turn into $10K+ leaks fast. Your roof at {address} is {age} years old \u2014 let us check it before a small fix becomes a big bill.\n\nFree 30-min post-storm inspection. Reply YES to book.\n\nP.S. Our maintenance members get this after every major storm + annual inspections, starting at $25/mo."}</div>
      </div></FadeIn>
      <FadeIn delay={80}>
        {!deployed ? <button onClick={deploy} disabled={deploying} style={{ width: "100%", padding: 16, background: deploying ? T.mute : T.red, color: "#fff", border: "none", borderRadius: 14, fontSize: 17, fontWeight: 600, cursor: deploying ? "wait" : "pointer" }}>{deploying ? "Personalizing 2,847 messages..." : "Deploy Storm Response \u2014 2,847 Contacts"}</button>
        : <div style={{ background: T.greenBg, borderRadius: 14, padding: 20, textAlign: "center" }}><div style={{ fontSize: 20, fontWeight: 700, color: T.green }}>Deployed {"\u2713"}</div><div style={{ fontSize: 14, color: T.sub, marginTop: 4 }}>2,847 MMS messages with roof images sending now</div></div>}
      </FadeIn>
    </div>
  );
}

/* ── Pipeline Detail with Funnels ── */
function PipelineDetail({ cat, onBack }) {
  const filtered = CAMPAIGNS_INIT.filter(c => c.cat === cat);
  return (
    <div style={{ maxWidth: 740, margin: "0 auto" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.accent, fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0, marginBottom: 24 }}>{"\u2039"} Dashboard</button>
      <FadeIn><h1 style={{ fontSize: 28, fontWeight: 700, color: T.text, margin: "0 0 28px" }}>{cat === "existing" ? "Existing Customers" : "New Outbound"}</h1></FadeIn>
      {[...filtered].sort((a, b) => (b.sent > 0 ? b.enrolled/b.sent : 0) - (a.sent > 0 ? a.enrolled/a.sent : 0)).map((c, i) => {
        const maxW = 100;
        const oW = c.sent > 0 ? c.opened / c.sent * maxW : 0;
        const rW = c.sent > 0 ? c.replied / c.sent * maxW : 0;
        const eW = c.sent > 0 ? c.enrolled / c.sent * maxW : 0;
        return (
          <FadeIn key={c.id} delay={i * 50}>
            <div style={{ background: T.card, borderRadius: 16, padding: 22, marginBottom: 12, boxShadow: T.shadow }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div><div style={{ fontSize: 17, fontWeight: 600, color: T.text }}>{c.name}</div><div style={{ fontSize: 13, color: T.mute, marginTop: 2 }}>{c.channels} · {c.status}</div></div>
                <div style={{ textAlign: "right" }}><div style={{ fontSize: 24, fontWeight: 700, color: T.green }}>{c.enrolled}</div><div style={{ fontSize: 11, color: T.mute }}>enrolled</div></div>
              </div>
              {c.sent > 0 ? (
                <div>
                  {[
                    { label: "Sent", value: c.sent, w: maxW, color: T.sub },
                    { label: "Opened", value: c.opened, w: oW, color: T.accent },
                    { label: "Replied", value: c.replied, w: rW, color: T.orange },
                    { label: "Enrolled", value: c.enrolled, w: eW, color: T.green },
                  ].map((bar, j) => (
                    <div key={j} style={{ marginBottom: 6 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 12, color: T.sub }}>{bar.label}</span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: bar.color }}>{bar.value.toLocaleString()} ({pct(bar.value, c.sent)}%)</span>
                      </div>
                      <div style={{ height: 6, borderRadius: 3, background: T.border }}>
                        <div style={{ height: 6, borderRadius: 3, background: bar.color, width: bar.w + "%", transition: "width 0.8s ease" }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : <div style={{ fontSize: 13, color: T.mute }}>Draft \u2014 not yet sent</div>}
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}

/* ── Campaign Edit ── */
function CampaignImage() {
  return (
    <div style={{ width: "100%", height: 200, borderRadius: 12, overflow: "hidden", position: "relative", background: "linear-gradient(135deg, #1a3a5c 0%, #0d4f8b 40%, #1565a8 70%, #2980b9 100%)" }}>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55%" }}>
        <div style={{ position: "absolute", bottom: 0, left: "8%", width: "35%", height: "90%", background: "linear-gradient(180deg, #8B7355 0%, #A0896B 30%, #6B5B47 100%)", borderRadius: "3px 3px 0 0" }} />
        <div style={{ position: "absolute", bottom: "90%", left: "8%", width: 0, height: 0, borderLeft: "calc(35% * 0.55) solid transparent", borderRight: "calc(35% * 0.55) solid transparent", borderBottom: "60px solid #5C4033", marginLeft: "-1.5%" }} />
        <div style={{ position: "absolute", bottom: "45%", left: "12%", width: "10%", height: "18%", background: "rgba(255,235,180,0.7)", borderRadius: 2 }} />
        <div style={{ position: "absolute", bottom: "45%", left: "26%", width: "10%", height: "18%", background: "rgba(255,235,180,0.7)", borderRadius: 2 }} />
        <div style={{ position: "absolute", bottom: 0, left: "19%", width: "11%", height: "35%", background: "rgba(255,235,180,0.5)", borderRadius: "2px 2px 0 0" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "15%", background: "linear-gradient(180deg, #4a7c59 0%, #3d6b4a 100%)" }} />
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.5) 100%)" }} />
      <div style={{ position: "absolute", top: "8%", right: "5%", width: 32, height: 32, borderRadius: "50%", background: "rgba(255,220,100,0.9)", boxShadow: "0 0 20px rgba(255,220,100,0.4)" }} />
      <div style={{ position: "absolute", bottom: 16, left: 20, right: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>Protect Your Roof Before Storm Season</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>Free 30-minute inspection · Lifeline Roofing Systems</div>
      </div>
    </div>
  );
}

function EmailPreview({ campaign, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: 520, maxHeight: "90vh", overflowY: "auto", borderRadius: 16, boxShadow: "0 24px 80px rgba(0,0,0,0.3)", background: "#f4f4f4" }}>
        <div style={{ background: "#fff", borderRadius: "16px 16px 0 0", overflow: "hidden" }}>
          {/* Email header */}
          <div style={{ background: "#1D1D1F", padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src={LIFELINE_LOGO} alt="Lifeline" style={{ height: 36, objectFit: "contain", filter: "brightness(0) invert(1)" }} />
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Lifeline Roofing Systems</div>
          </div>
          {/* Hero image */}
          <CampaignImage />
          {/* Body */}
          <div style={{ padding: "28px 32px" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#1D1D1F", lineHeight: 1.3, marginBottom: 16 }}>
              {campaign.name.includes("Storm") ? "Storm Season Is Here. Is Your Roof Ready?" :
               campaign.name.includes("5+") ? "Your Roof Is Getting Older. Here\u2019s What That Means." :
               campaign.name.includes("Re-Engage") ? "It\u2019s Been a While. Let\u2019s Check In." :
               "Your Roof Deserves Professional Attention"}
            </div>
            <div style={{ fontSize: 15, color: "#555", lineHeight: 1.7, marginBottom: 20 }}>
              Hi {"{{first_name}}"},
              <br /><br />
              {campaign.template.replace(/\{name\}/g, "{{first_name}}").replace(/\{address\}/g, "{{address}}").replace(/\{age\}/g, "{{roof_age}}").replace(/\{hail\}/g, "{{hail_count}}")}
              <br /><br />
              Our maintenance members get annual inspections, post-storm checks, and 10% off all service \u2014 starting at just $25/mo.
            </div>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ display: "inline-block", background: "#0071E3", color: "#fff", padding: "14px 40px", borderRadius: 980, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                Book My Free Inspection
              </div>
            </div>
            <div style={{ textAlign: "center", fontSize: 13, color: "#999" }}>
              or call us at <span style={{ color: "#0071E3", fontWeight: 600 }}>936-701-2242</span>
            </div>
          </div>
          {/* Footer */}
          <div style={{ borderTop: "1px solid #eee", padding: "20px 32px", textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "#999", lineHeight: 1.6 }}>
              Lifeline Roofing Systems · 1300 S Frazier St, Suite 215, Conroe, TX 77301
              <br />CertainTeed Select ShingleMaster · 30+ Years Experience
              <br /><span style={{ color: "#bbb" }}>You\u2019re receiving this because you\u2019re a valued Lifeline customer.</span>
            </div>
          </div>
        </div>
        <div style={{ padding: "16px 32px", textAlign: "center" }}>
          <button onClick={onClose} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 980, padding: "8px 24px", fontSize: 13, fontWeight: 600, color: "#555", cursor: "pointer" }}>Close Preview</button>
        </div>
      </div>
    </div>
  );
}

function MmsPreview({ campaign, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: 320 }}>
        <div style={{ background: "#000", borderRadius: 32, padding: "14px 10px 16px" }}>
          <div style={{ background: "#fff", borderRadius: 22, padding: "18px 14px", minHeight: 460 }}>
            <div style={{ fontSize: 11, color: "#AEAEB2", marginBottom: 10 }}>MMS · Lifeline Roofing · now</div>
            <CampaignImage />
            <div style={{ background: "#F7F6F3", borderRadius: 14, borderBottomLeftRadius: 4, padding: "12px 14px", fontSize: 14, color: "#1D1D1F", lineHeight: 1.55, marginTop: 10 }}>
              {campaign.template.replace(/\{name\}/g, "Tony").replace(/\{address\}/g, "Post Oak Blvd").replace(/\{age\}/g, "6.2").replace(/\{hail\}/g, "2")}
            </div>
            <div style={{ textAlign: "center", marginTop: 14 }}>
              <div style={{ display: "inline-block", background: "#0071E3", color: "#fff", padding: "10px 28px", borderRadius: 980, fontSize: 14, fontWeight: 600 }}>
                YES \u2014 Book Free Inspection
              </div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.9)", border: "none", borderRadius: 980, padding: "8px 24px", fontSize: 13, fontWeight: 600, color: "#555", cursor: "pointer" }}>Close Preview</button>
        </div>
      </div>
    </div>
  );
}

function CampaignEdit({ campaign, onBack }) {
  const [c, setC] = useState({ ...campaign });
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(null);
  function update(f, v) { setC(p => ({ ...p, [f]: v })); setSaved(false); }
  const isEmail = c.channels.toLowerCase().includes("email");
  const isMms = c.channels.toLowerCase().includes("mms") || c.channels.toLowerCase().includes("sms");
  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.accent, fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0, marginBottom: 24 }}>{"\u2039"} Campaigns</button>
      <FadeIn>
        <input value={c.name} onChange={e => update("name", e.target.value)} style={{ fontSize: 28, fontWeight: 700, color: T.text, border: "none", outline: "none", background: "transparent", width: "100%", padding: 0, marginBottom: 24, fontFamily: T.font }} />
      </FadeIn>
      {c.sent > 0 && <FadeIn delay={20}><div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {[{l:"Sent",v:c.sent,c:T.text},{l:"Opened",v:c.opened,c:T.accent},{l:"Replied",v:c.replied,c:T.orange},{l:"Enrolled",v:c.enrolled,c:T.green}].map(s => (
          <div key={s.l} style={{ flex: 1, background: T.card, borderRadius: 14, padding: "14px 16px", boxShadow: T.shadow }}>
            <div style={{ fontSize: 11, color: T.mute, marginBottom: 4 }}>{s.l}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v.toLocaleString()}</div>
          </div>
        ))}
      </div></FadeIn>}
      <FadeIn delay={40}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 10 }}>CHANNELS</div>
        <input value={c.channels} onChange={e => update("channels", e.target.value)} style={{ fontSize: 15, color: T.text, border: "none", outline: "none", background: T.bg, borderRadius: 10, padding: "10px 14px", width: "100%", fontFamily: T.font, boxSizing: "border-box" }} />
      </div></FadeIn>
      <FadeIn delay={50}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 10 }}>CAMPAIGN IMAGE</div>
        <CampaignImage />
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button style={{ flex: 1, padding: "8px 0", background: T.bg, border: "1px solid " + T.border, borderRadius: 10, fontSize: 12, fontWeight: 600, color: T.sub, cursor: "pointer" }}>Upload Image</button>
          <button style={{ flex: 1, padding: "8px 0", background: T.bg, border: "1px solid " + T.border, borderRadius: 10, fontSize: 12, fontWeight: 600, color: T.sub, cursor: "pointer" }}>AI Generate</button>
          <button style={{ flex: 1, padding: "8px 0", background: T.bg, border: "1px solid " + T.border, borderRadius: 10, fontSize: 12, fontWeight: 600, color: T.sub, cursor: "pointer" }}>Use Roof Satellite</button>
        </div>
      </div></FadeIn>
      <FadeIn delay={60}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 10 }}>MESSAGE TEMPLATE</div>
        <textarea value={c.template} onChange={e => update("template", e.target.value)} rows={5} style={{ fontSize: 15, color: T.text, border: "none", outline: "none", background: T.bg, borderRadius: 10, padding: "12px 14px", width: "100%", fontFamily: T.font, lineHeight: 1.6, resize: "vertical", boxSizing: "border-box" }} />
      </div></FadeIn>
      <FadeIn delay={70}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 12 }}>PREVIEW</div>
        <div style={{ display: "flex", gap: 8 }}>
          {isEmail && <button onClick={() => setPreview("email")} style={{ flex: 1, padding: "12px", background: T.accentBg, border: "1px solid rgba(0,113,227,0.15)", borderRadius: 12, fontSize: 14, fontWeight: 600, color: T.accent, cursor: "pointer" }}>Preview Email</button>}
          {isMms && <button onClick={() => setPreview("mms")} style={{ flex: 1, padding: "12px", background: T.accentBg, border: "1px solid rgba(0,113,227,0.15)", borderRadius: 12, fontSize: 14, fontWeight: 600, color: T.accent, cursor: "pointer" }}>Preview MMS</button>}
        </div>
      </div></FadeIn>
      <FadeIn delay={80}><div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setSaved(true)} style={{ flex: 1, background: T.accent, color: "#fff", border: "none", borderRadius: 14, padding: 14, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>{saved ? "Saved \u2713" : "Save Changes"}</button>
        {c.status === "draft" && <button style={{ padding: "14px 28px", background: T.green, color: "#fff", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Launch</button>}
      </div></FadeIn>
      {preview === "email" && <EmailPreview campaign={c} onClose={() => setPreview(null)} />}
      {preview === "mms" && <MmsPreview campaign={c} onClose={() => setPreview(null)} />}
    </div>
  );
}

/* ── Dashboard ── */
function RiskRing({ score, size = 32 }) {
  const r = (size - 4) / 2;
  const circ = 2 * Math.PI * r;
  const color = score >= 80 ? T.red : score >= 60 ? T.orange : T.mute;
  const bg = score >= 80 ? T.redBg : score >= 60 ? T.orangeBg : "rgba(0,0,0,0.03)";
  return (
    <div style={{ position: "relative", width: size, height: size, borderRadius: "50%", background: bg, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth={2.5} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={2.5} strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 100)} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size > 28 ? 10 : 8, fontWeight: 700, color }}>{score}</div>
    </div>
  );
}

/* ── At Risk Detail ── */
function AtRiskDetail({ member, onBack }) {
  const [showAI, setShowAI] = useState(false);
  const [showMsg, setShowMsg] = useState(false);
  const [msgDone, setMsgDone] = useState(false);
  const [sent, setSent] = useState(false);
  const m = member;

  const aiText = m.name + " is on the " + m.plan + " plan. " + m.detail + " Based on a roof age of " + m.roofAge + " years and " + m.hail + " recorded hail events from StormPull data, combined with the current engagement gap, this member has a " + m.score + "/100 churn risk score. Recommended action: " + (m.score >= 80 ? "Immediate phone call from a rep. Do not rely on automated outreach for this one." : "Send a personalized re-engagement text with a direct scheduling link.");

  const smsText = "Hey " + m.name.split(" ")[0] + ", this is Lifeline Roofing. " + (m.issue.includes("overdue") ? "Your annual roof check-up is overdue and we want to make sure you\u2019re still protected. With " + m.hail + " hail events on record for your area, it\u2019s worth getting eyes on it." : m.issue.includes("Renewal") ? "Your maintenance plan is up for renewal soon. You\u2019ve had " + m.hail + " hail events hit your area \u2014 staying covered means we catch the small stuff before it becomes a big bill." : "It\u2019s been a while since we checked in. Your roof at " + m.addr.split(",")[0] + " is " + m.roofAge + " years in and your area has seen " + m.hail + " hail events. Want us to come take a look?") + " Reply YES to schedule.";

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.accent, fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0, marginBottom: 24 }}>{"\u2039"} Dashboard</button>

      {/* Hero */}
      <FadeIn>
        <div style={{ background: T.card, borderRadius: 16, padding: "24px 28px", boxShadow: T.shadow, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <RiskRing score={m.score} size={64} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: T.text }}>{m.name}</div>
              <div style={{ fontSize: 14, color: T.sub, marginTop: 2 }}>{m.addr}</div>
              <div style={{ fontSize: 13, color: T.sub, marginTop: 2 }}>{m.phone} · {m.plan} Plan</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: T.mute }}>Risk Score</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: m.score >= 80 ? T.red : T.orange }}>{m.score}</div>
            </div>
          </div>
          <div style={{ marginTop: 16, padding: "12px 16px", background: T.redBg, borderRadius: 10, fontSize: 14, color: T.red, fontWeight: 600 }}>{m.issue}</div>
        </div>
      </FadeIn>

      {/* Data tiles */}
      <FadeIn delay={30}>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {[
            { l: "Roof Age", v: m.roofAge + " yr", color: parseFloat(m.roofAge) >= 5 ? T.orange : T.text },
            { l: "Hail Events", v: String(m.hail), color: m.hail >= 3 ? T.red : T.text },
            { l: "Plan", v: m.plan },
            { l: "Score", v: m.score + "/100", color: m.score >= 80 ? T.red : T.orange },
          ].map(d => (
            <div key={d.l} style={{ flex: 1, background: T.card, borderRadius: 14, padding: "14px 16px", boxShadow: T.shadow }}>
              <div style={{ fontSize: 11, color: T.mute, marginBottom: 4 }}>{d.l}</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: d.color || T.text }}>{d.v}</div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* AI Analysis + AI Outreach */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <FadeIn delay={50}>
          <div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: T.accent }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: T.sub }}>AI Analysis</span>
            </div>
            <div style={{ fontSize: 13, color: T.mute, fontStyle: "italic", marginBottom: 14, lineHeight: 1.5 }}>
              The AI reviewed {m.name.split(" ")[0]}'s membership status, roof data, hail history, and engagement patterns to generate this assessment.
            </div>
            {!showAI ? (
              <div style={{ textAlign: "center", padding: "14px 0" }}>
                <button onClick={() => setShowAI(true)} style={{ background: T.accent, color: "#fff", border: "none", borderRadius: 980, padding: "10px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  Analyze This Roof
                </button>
              </div>
            ) : (
              <div style={{ fontSize: 14, color: T.sub, lineHeight: 1.75 }}>
                <Typer text={aiText} speed={8} />
              </div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={70}>
          <div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: T.green }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: T.sub }}>AI Outreach</span>
            </div>
            <div style={{ fontSize: 13, color: T.mute, fontStyle: "italic", marginBottom: 14, lineHeight: 1.5 }}>
              Not a template. Written specifically for {m.name.split(" ")[0]} based on their risk factors and the right tone for Lifeline.
            </div>
            {!showMsg ? (
              <div style={{ textAlign: "center", padding: "14px 0" }}>
                <button onClick={() => setShowMsg(true)} style={{ background: T.accent, color: "#fff", border: "none", borderRadius: 980, padding: "10px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  Write a Message
                </button>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: 14, color: T.sub, lineHeight: 1.75, marginBottom: 14 }}>
                  <Typer text={smsText} speed={8} onDone={() => setMsgDone(true)} />
                </div>
                {msgDone && !sent && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => setSent(true)} style={{ flex: 1, background: T.accent, color: "#fff", border: "none", borderRadius: 980, padding: "10px 0", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Send SMS</button>
                    <button style={{ padding: "10px 18px", background: "transparent", color: T.sub, border: "1px solid " + T.border, borderRadius: 980, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Edit</button>
                  </div>
                )}
                {sent && (
                  <div style={{ padding: "12px 16px", background: T.greenBg, borderRadius: 10, textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.green }}>Sent to {m.phone}</div>
                    <div style={{ fontSize: 12, color: T.sub, marginTop: 3 }}>If they reply, it shows up in Responses instantly.</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

function Dashboard({ onSelect, onPipeline, onStorm, onRiskSelect }) {
  const [expanded, setExpanded] = useState(false);
  const [riskExpanded, setRiskExpanded] = useState(false);
  const [dueExpanded, setDueExpanded] = useState(false);
  const [dueSelected, setDueSelected] = useState(null);
  const [pct, setPct] = useState(15);
  const riskShown = riskExpanded ? AT_RISK : AT_RISK.slice(0, 3);
  const dueShown = dueExpanded ? DUE_THIS_MONTH : DUE_THIS_MONTH.slice(0, 3);
  const shown = expanded ? CALL_LIST : CALL_LIST.slice(0, 4);
  return (
    <div style={{ maxWidth: 740, margin: "0 auto" }}>
      <FadeIn><div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {[
          { l: "Contacts", v: "4,218", c: T.text, sub: null },
          { l: "Members", v: "487", c: T.green, sub: null },
          { l: "MRR", v: "$22.4K", c: T.green, sub: "\u2192 $34K in 6mo" },
          { l: "In Pipeline", v: "2,840", c: T.accent, sub: null },
        ].map(s => (
          <div key={s.l} style={{ flex: 1, background: T.card, borderRadius: 14, padding: 18, boxShadow: T.shadow }}>
            <div style={{ fontSize: 11, color: T.mute, fontWeight: 500 }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.c, marginTop: 6, letterSpacing: -1 }}>{s.v}</div>
            {s.sub && <div style={{ fontSize: 11, color: T.accent, marginTop: 4, fontWeight: 500 }}>{s.sub}</div>}
          </div>
        ))}
      </div></FadeIn>

      {/* Storm Banner */}
      <FadeIn delay={20}><div onClick={onStorm} style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #2d1b3d 50%, #1a1a2e 100%)", borderRadius: 16, padding: "18px 22px", marginBottom: 24, cursor: "pointer", display: "flex", alignItems: "center", gap: 16 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><polyline points="13 11 9 17 15 17 11 23"/></svg>
        <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Storms hit Montgomery County last night</div><div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>2,847 customers in path. Post-storm check-up campaign ready.</div></div>
        <div style={{ background: T.red, color: "#fff", padding: "8px 18px", borderRadius: 980, fontSize: 13, fontWeight: 600, flexShrink: 0 }}>Deploy</div>
      </div></FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24, alignItems: "start" }}>
        {/* At Risk */}
        <FadeIn delay={40}><div style={{ background: T.card, borderRadius: 16, padding: 20, boxShadow: T.shadow }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: T.text }}>At Risk</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.red }}>{AT_RISK.length} members</div>
          </div>
          {riskShown.map((m, i) => (
            <div key={i} onClick={() => onRiskSelect(m)} style={{ padding: "8px 0", borderTop: i > 0 ? "1px solid " + T.border : "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
              <RiskRing score={m.score} />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{m.name}</span>
                <div style={{ fontSize: 12, color: T.sub, marginTop: 1 }}>{m.issue}</div>
              </div>
              <span style={{ color: T.mute, fontSize: 13 }}>{"\u203A"}</span>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <button onClick={() => setRiskExpanded(!riskExpanded)} style={{ background: "none", border: "none", fontSize: 11, fontWeight: 600, color: T.red, cursor: "pointer", padding: "4px 0" }}>
              {riskExpanded ? "Show less" : "See all " + AT_RISK.length + " at risk"} {"\u203A"}
            </button>
          </div>
        </div></FadeIn>

        {/* Due This Month */}
        <FadeIn delay={60}><div style={{ background: T.card, borderRadius: 16, padding: 20, boxShadow: T.shadow }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: T.text }}>Due This Month</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.accent }}>{DUE_THIS_MONTH.length} visits</div>
          </div>
          {dueShown.map((v, i) => (
            <div key={i}>
              <div onClick={() => setDueSelected(dueSelected === i ? null : i)} style={{ padding: "8px 0", borderTop: i > 0 ? "1px solid " + T.border : "none", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: T.accentBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, fontWeight: 700, color: T.accent }}>{v.date.split(" ")[1]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: T.sub, marginTop: 1 }}>{v.type}</div>
                </div>
                <span style={{ color: T.mute, fontSize: 13 }}>{"\u203A"}</span>
              </div>
              {dueSelected === i && (
                <div style={{ padding: "10px 12px", background: T.accentBg, borderRadius: 10, marginBottom: 6, marginTop: 2 }}>
                  <div style={{ fontSize: 12, color: T.sub, marginBottom: 6 }}>{v.addr} · {v.phone}</div>
                  <div style={{ display: "flex", gap: 6, fontSize: 11, color: T.mute, marginBottom: 10 }}>
                    <span>Roof: {v.roofAge}yr</span><span>·</span><span>Hail: {v.hail}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ flex: 1, padding: "6px 0", background: T.accent, color: "#fff", border: "none", borderRadius: 980, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Send Reminder</button>
                    <button style={{ flex: 1, padding: "6px 0", background: T.card, color: T.accent, border: "1px solid " + T.border, borderRadius: 980, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Reschedule</button>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <button onClick={() => { setDueExpanded(!dueExpanded); setDueSelected(null); }} style={{ background: "none", border: "none", fontSize: 11, fontWeight: 600, color: T.accent, cursor: "pointer", padding: "4px 0" }}>
              {dueExpanded ? "Show less" : "See all " + DUE_THIS_MONTH.length + " due"} {"\u203A"}
            </button>
          </div>
        </div></FadeIn>
      </div>

      {/* Call List */}
      <FadeIn delay={80}><h2 style={{ fontSize: 22, fontWeight: 700, color: T.text, margin: "0 0 4px" }}>Your Call List</h2><p style={{ fontSize: 14, color: T.sub, margin: "0 0 18px" }}>Platinum contacts. These close on a phone call.</p></FadeIn>
      {shown.map((c, i) => (
        <FadeIn key={c.id} delay={100 + i * 25}>
          <div onClick={() => onSelect(c)} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", background: T.card, borderRadius: 14, marginBottom: 8, cursor: "pointer", boxShadow: T.shadow }}>
            <RoofThumb id={c.id} />
            <div style={{ flex: 1 }}><div style={{ fontSize: 16, fontWeight: 600, color: T.text }}>{c.name}</div><div style={{ fontSize: 13, color: T.sub, marginTop: 2 }}>{roofAge(c.installed)} yr · {c.hail} hail · ${(c.propValue/1000).toFixed(0)}K</div></div>
            <div style={{ textAlign: "right", flexShrink: 0 }}><div style={{ fontSize: 15, fontWeight: 600, color: T.accent }}>{c.phone}</div><div style={{ fontSize: 11, color: T.mute, marginTop: 2 }}>Score {c.score}</div></div>
          </div>
        </FadeIn>
      ))}
      <FadeIn delay={220}><button onClick={() => setExpanded(!expanded)} style={{ width: "100%", padding: 12, background: T.card, border: "none", borderRadius: 14, fontSize: 14, fontWeight: 600, color: T.accent, cursor: "pointer", boxShadow: T.shadow }}>{expanded ? "Show Less" : "See All 45 Platinum Contacts"}</button></FadeIn>

      {/* Existing Pipeline */}
      <FadeIn delay={260}><h2 style={{ fontSize: 22, fontWeight: 700, color: T.text, margin: "32px 0 4px" }}>Existing Customers</h2><p style={{ fontSize: 14, color: T.sub, margin: "0 0 18px" }}>Automated maintenance outreach. MMS, SMS, and email.</p></FadeIn>
      <FadeIn delay={280}><div onClick={() => onPipeline("existing")} style={{ background: T.card, borderRadius: 16, padding: 24, boxShadow: T.shadow, marginBottom: 8, cursor: "pointer" }}>
        <div style={{ display: "flex", gap: 24, marginBottom: 18 }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: T.mute }}>MMS + SMS</div><div style={{ fontSize: 32, fontWeight: 700, color: T.text, marginTop: 4 }}>1,860</div></div>
          <div style={{ width: 1, background: T.border }} />
          <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: T.mute }}>Email Drip</div><div style={{ fontSize: 32, fontWeight: 700, color: T.text, marginTop: 4 }}>1,871</div></div>
        </div>
        <div style={{ background: T.bg, borderRadius: 12, padding: "14px 18px", display: "flex", justifyContent: "space-between" }}>
          {[{l:"Sent",v:"3,969",c:T.text},{l:"Opened",v:"1,763",c:T.accent},{l:"Replied",v:"343",c:T.orange},{l:"Enrolled",v:"74",c:T.green}].map(s => (
            <div key={s.l} style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div><div style={{ fontSize: 11, color: T.mute, marginTop: 2 }}>{s.l}</div></div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 12, fontSize: 13, fontWeight: 600, color: T.accent }}>View campaign breakdown {"\u203A"}</div>
      </div></FadeIn>

      {/* New Outbound */}
      <FadeIn delay={320}><h2 style={{ fontSize: 22, fontWeight: 700, color: T.text, margin: "32px 0 4px" }}>New Outbound</h2><p style={{ fontSize: 14, color: T.sub, margin: "0 0 18px" }}>Cold outreach to homeowners in your service area.</p></FadeIn>
      <FadeIn delay={340}><div onClick={() => onPipeline("new")} style={{ background: T.card, borderRadius: 16, padding: 24, boxShadow: T.shadow, cursor: "pointer" }}>
        <div style={{ display: "flex", gap: 24, marginBottom: 18 }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: T.mute }}>MMS Outbound</div><div style={{ fontSize: 32, fontWeight: 700, color: T.text, marginTop: 4 }}>4,300</div></div>
          <div style={{ width: 1, background: T.border }} />
          <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: T.mute }}>Email Outbound</div><div style={{ fontSize: 32, fontWeight: 700, color: T.text, marginTop: 4 }}>1,500</div></div>
        </div>
        <div style={{ background: T.bg, borderRadius: 12, padding: "14px 18px", display: "flex", justifyContent: "space-between" }}>
          {[{l:"Sent",v:"2,420",c:T.text},{l:"Opened",v:"726",c:T.accent},{l:"Replied",v:"95",c:T.orange},{l:"Enrolled",v:"17",c:T.green}].map(s => (
            <div key={s.l} style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 700, color: s.c }}>{s.v}</div><div style={{ fontSize: 11, color: T.mute, marginTop: 2 }}>{s.l}</div></div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 12, fontSize: 13, fontWeight: 600, color: T.accent }}>View campaign breakdown {"\u203A"}</div>
      </div></FadeIn>

      {/* Revenue Calculator */}
      <FadeIn delay={380}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: T.text, margin: "32px 0 4px" }}>Revenue Projection</h2>
        <p style={{ fontSize: 14, color: T.sub, margin: "0 0 18px" }}>Model your maintenance revenue based on enrollment rate.</p>
      </FadeIn>
      <FadeIn delay={400}>
        <div style={{ background: T.card, borderRadius: 16, padding: 24, boxShadow: T.shadow }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: T.sub }}>Enrollment rate</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: T.accent }}>{pct}%</span>
            </div>
            <input type="range" min={5} max={40} value={pct} onChange={e => setPct(Number(e.target.value))} style={{ width: "100%", accentColor: T.accent, height: 6 }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.mute, marginTop: 4 }}>
              <span>5%</span><span>Conservative</span><span>40%</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            {[
              { l: "Members", v: Math.round(4218 * pct / 100).toLocaleString(), sub: "at $38 avg/mo" },
              { l: "Monthly", v: "$" + (Math.round(4218 * pct / 100) * 38).toLocaleString(), sub: "recurring" },
              { l: "Annual", v: "$" + (Math.round(4218 * pct / 100 * 38 * 12 / 1000)).toLocaleString() + "K", sub: "ARR" },
            ].map(s => (
              <div key={s.l} style={{ flex: 1, textAlign: "center", padding: "16px 0", background: T.bg, borderRadius: 12 }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: T.accent, letterSpacing: -0.5 }}>{s.v}</div>
                <div style={{ fontSize: 11, color: T.mute, marginTop: 4 }}>{s.l} {s.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: "14px 18px", background: T.greenBg, borderRadius: 12, textAlign: "center" }}>
            <div style={{ fontSize: 13, color: T.sub }}>From customers currently generating</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: T.green, marginTop: 2 }}>$0 {"\u2192"} ${(Math.round(4218 * pct / 100) * 38).toLocaleString()}/mo</div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

/* ── Campaigns List ── */
function CampaignsView({ onEdit }) {
  return (
    <div style={{ maxWidth: 740, margin: "0 auto" }}>
      <FadeIn><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 28 }}>
        <div><h1 style={{ fontSize: 28, fontWeight: 700, color: T.text, margin: 0 }}>Campaigns</h1><p style={{ fontSize: 14, color: T.sub, margin: "4px 0 0" }}>Tap to edit.</p></div>
        <button style={{ background: T.accent, color: "#fff", border: "none", borderRadius: 980, padding: "0 20px", fontSize: 14, fontWeight: 600, cursor: "pointer", height: 34, display: "inline-flex", alignItems: "center", marginTop: 20 }}>+ New</button>
      </div></FadeIn>
      {CAMPAIGNS_INIT.map((c, i) => (
        <FadeIn key={c.id} delay={i * 40}>
          <div onClick={() => onEdit(c)} style={{ background: T.card, borderRadius: 14, padding: "18px 22px", marginBottom: 10, boxShadow: T.shadow, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: T.text }}>{c.name}</span>
              <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, color: c.cat === "existing" ? T.accent : T.orange, background: c.cat === "existing" ? T.accentBg : T.orangeBg }}>{c.cat === "existing" ? "Existing" : "New"}</span>
              <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, color: c.status === "active" ? T.green : c.status === "completed" ? T.accent : T.mute, background: c.status === "active" ? T.greenBg : c.status === "completed" ? T.accentBg : "rgba(0,0,0,.03)" }}>{c.status}</span>
              <span style={{ fontSize: 12, color: T.mute, marginLeft: "auto" }}>{c.channels}</span>
            </div>
            <div style={{ display: "flex", gap: 20, fontSize: 13, color: T.sub }}>
              <span>Sent <b style={{ color: T.text }}>{c.sent.toLocaleString()}</b></span>
              <span>Opened <b>{c.opened}</b> ({pct(c.opened,c.sent)}%)</span>
              <span>Replied <b>{c.replied}</b></span>
              <span>Enrolled <b style={{ color: T.green }}>{c.enrolled}</b></span>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

/* ── Responses with CRM Scheduling ── */
function ResponsesView({ replies, setReplies, onSelect }) {
  const [booking, setBooking] = useState(null);
  const [booked, setBooked] = useState({});

  function startBook(e, id) { e.stopPropagation(); setBooking(id); }
  function confirmSlot(e, replyId, slot) {
    e.stopPropagation();
    setBooked(prev => ({ ...prev, [replyId]: slot }));
    setReplies(p => p.map(r => r.id === replyId ? { ...r, done: true, action: "book" } : r));
    setBooking(null);
  }
  function handle(e, id, a) { e.stopPropagation(); setReplies(p => p.map(r => r.id === id ? { ...r, done: true, action: a } : r)); }
  const labels = { book: "Booked", enroll: "Enrolled", later: "Later", pass: "Passed" };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <FadeIn><h1 style={{ fontSize: 28, fontWeight: 700, color: T.text, margin: "0 0 4px" }}>Responses</h1><p style={{ fontSize: 14, color: T.sub, margin: "0 0 28px" }}>Tap to open profile. Book directly from CRM schedule.</p></FadeIn>
      {replies.map((r, i) => {
        const c = REPLY_CONTACTS.find(x => x.id === r.cid);
        if (!c) return null;
        const isBooking = booking === r.id;
        const wasBooked = booked[r.id];
        return (
          <FadeIn key={r.id} delay={i * 40}>
            <div onClick={() => onSelect(c)} style={{ background: T.card, borderRadius: 14, padding: 20, marginBottom: 10, boxShadow: T.shadow, opacity: r.done ? 0.5 : 1, cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <RoofThumb id={c.id} size={40} />
                <div style={{ flex: 1 }}><div style={{ fontSize: 16, fontWeight: 600, color: T.text }}>{c.name}</div><div style={{ fontSize: 13, color: T.sub }}>{c.phone} · {r.time}</div></div>
              </div>
              <div style={{ padding: "12px 16px", background: T.bg, borderRadius: 12, fontSize: 15, color: T.text, lineHeight: 1.5, marginBottom: 12 }}>"{r.msg}"</div>

              {isBooking && (
                <div style={{ background: T.accentBg, borderRadius: 12, padding: 16, marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.accent, marginBottom: 10 }}>CRM AVAILABLE SLOTS</div>
                  {CRM_SLOTS.map(slot => (
                    <div key={slot.id} onClick={e => confirmSlot(e, r.id, slot)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: T.card, borderRadius: 10, marginBottom: 6, cursor: "pointer", border: "1px solid " + T.border }}>
                      <div><div style={{ fontSize: 14, fontWeight: 600, color: T.text }}>{slot.label}</div><div style={{ fontSize: 12, color: T.sub }}>{slot.time}</div></div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: T.accent }}>Book</div>
                    </div>
                  ))}
                  <div style={{ fontSize: 11, color: T.mute, marginTop: 4 }}>Auto-texts {c.name.split(" ")[0]} the confirmation on booking</div>
                </div>
              )}

              {wasBooked && (
                <div style={{ background: T.greenBg, borderRadius: 12, padding: "12px 16px", marginBottom: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.green }}>Booked: {wasBooked.label}, {wasBooked.time}</div>
                  <div style={{ fontSize: 12, color: T.sub, marginTop: 2 }}>Auto-texted {c.name.split(" ")[0]}: "You're confirmed for {wasBooked.label} at {wasBooked.time.split(" - ")[0]}. See you then!"</div>
                </div>
              )}

              {!r.done && !isBooking && (
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={e => startBook(e, r.id)} style={{ padding: "8px 18px", borderRadius: 980, border: "none", background: T.green, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Book Inspection</button>
                  <button onClick={e => handle(e,r.id,"enroll")} style={{ padding: "8px 18px", borderRadius: 980, border: "none", background: T.accent, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Enroll</button>
                  <button onClick={e => handle(e,r.id,"later")} style={{ padding: "8px 18px", borderRadius: 980, border: "1px solid "+T.border, background: "transparent", color: T.sub, fontSize: 13, cursor: "pointer" }}>Later</button>
                  <button onClick={e => handle(e,r.id,"pass")} style={{ padding: "8px 18px", borderRadius: 980, border: "1px solid "+T.border, background: "transparent", color: T.mute, fontSize: 13, cursor: "pointer" }}>Pass</button>
                </div>
              )}
              {r.done && !wasBooked && <div style={{ fontSize: 13, fontWeight: 600, color: T.green }}>{labels[r.action]}</div>}
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}

/* ── Contact Detail ── */
function DetailView({ c, onBack }) {
  const [showMsg, setShowMsg] = useState(false);
  const [typed, setTyped] = useState(false);
  const [sent, setSent] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [plan, setPlan] = useState("Annual");
  const a = roofAge(c.installed);
  const mms = "Hey " + c.name.split(" ")[0] + ", this is Lifeline Roofing. That\u2019s your roof above \u2014 " + a + " years in with " + c.hail + " hail event" + (c.hail !== 1 ? "s" : "") + " on record. A 30-minute check now can save you thousands. Reply YES for a free inspection.";
  const neighbors = [
    { addr: (parseInt(c.addr) + 102) + " " + (c.street || c.addr.split(" ").slice(1).join(" ")), status: "non-customer" },
    { addr: (parseInt(c.addr) + 215) + " " + (c.street || c.addr.split(" ").slice(1).join(" ")), status: "non-customer" },
    { addr: (parseInt(c.addr) - 88) + " " + (c.street || c.addr.split(" ").slice(1).join(" ")), status: "non-customer" },
  ];

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: T.accent, fontSize: 15, fontWeight: 500, cursor: "pointer", padding: 0, marginBottom: 24 }}>{"\u2039"} Back</button>
      <FadeIn><RoofHero c={c} /></FadeIn>
      <FadeIn delay={30}><div style={{ marginTop: 20, marginBottom: 28 }}><h1 style={{ fontSize: 28, fontWeight: 700, color: T.text, margin: 0 }}>{c.name}</h1><div style={{ fontSize: 15, color: T.sub, marginTop: 4 }}>{c.addr}</div></div></FadeIn>
      <FadeIn delay={50}><div style={{ background: T.purpleBg, borderRadius: 16, padding: "20px 24px", marginBottom: 16, border: "1px solid rgba(175,82,222,0.08)" }}>
        <div style={{ fontSize: 32, fontWeight: 700, color: T.text }}>{c.phone}</div>
        <div style={{ fontSize: 14, color: T.sub, marginTop: 8, lineHeight: 1.6 }}>{c.shingle} roof, {a} years old, {c.hail} hail events, ${(c.propValue/1000).toFixed(0)}K property. {parseFloat(a) >= 5 ? "Lead with free post-storm check." : "Maintenance enrollment candidate."}</div>
      </div></FadeIn>
      <FadeIn delay={70}><div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {[{l:"Roof Age",v:a+" yr",color:parseFloat(a)>=5?T.orange:T.text},{l:"Hail",v:String(c.hail),color:c.hail>=3?T.red:T.text},{l:"Sq Ft",v:c.sqft.toLocaleString()},{l:"Home Value",v:"$"+(c.propValue/1000).toFixed(0)+"K"}].map(d => (
          <div key={d.l} style={{ flex: 1, background: T.card, borderRadius: 14, padding: "14px 16px", boxShadow: T.shadow }}><div style={{ fontSize: 11, color: T.mute, marginBottom: 4 }}>{d.l}</div><div style={{ fontSize: 18, fontWeight: 600, color: d.color || T.text }}>{d.v}</div></div>
        ))}
      </div></FadeIn>

      {/* MMS */}
      <FadeIn delay={90}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 14 }}>MMS OUTREACH</div>
        {!showMsg ? <button onClick={() => setShowMsg(true)} style={{ width: "100%", background: T.accent, color: "#fff", border: "none", borderRadius: 14, padding: 14, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Generate MMS with Roof Image</button> : (
          <div>
            <div style={{ padding: "14px 18px", background: T.bg, borderRadius: 12, fontSize: 15, color: T.text, lineHeight: 1.65 }}><Typer text={mms} speed={6} onDone={() => setTyped(true)} /></div>
            {typed && !sent && <button onClick={() => setSent(true)} style={{ width: "100%", marginTop: 12, background: T.accent, color: "#fff", border: "none", borderRadius: 14, padding: 14, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Send MMS to {c.phone}</button>}
            {sent && <div style={{ marginTop: 12, padding: 14, background: T.greenBg, borderRadius: 12, textAlign: "center", fontSize: 15, fontWeight: 600, color: T.green }}>Sent with roof image</div>}
          </div>
        )}
      </div></FadeIn>

      {/* Neighborhood */}
      <FadeIn delay={110}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 12 }}>ON THIS STREET</div>
        <div style={{ fontSize: 13, color: T.sub, marginBottom: 12 }}>After inspecting this roof, knock these doors. Same age homes, same storm exposure.</div>
        {neighbors.map((n, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: i > 0 ? "1px solid " + T.border : "none" }}>
            <div style={{ fontSize: 13, color: T.text }}>{n.addr.split(",")[0]}</div>
            <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, color: T.orange, background: T.orangeBg }}>not a customer</span>
          </div>
        ))}
      </div></FadeIn>

      {/* Post-Service Automation (visible for context) */}
      <FadeIn delay={130}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow, marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 12 }}>AFTER INSPECTION (AUTO)</div>
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { step: "Inspection", color: T.accent },
            { step: "Upsell text", color: T.orange },
            { step: "Referral ask", color: T.purple },
            { step: "Review request", color: T.green },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, display: "flex", alignItems: "center" }}>
              <div style={{ width: "100%", padding: "10px 6px", background: s.color + "10", borderRadius: 10, textAlign: "center", border: "1px solid " + s.color + "20" }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: s.color, margin: "0 auto 5px" }} />
                <div style={{ fontSize: 11, fontWeight: 600, color: s.color }}>{s.step}</div>
              </div>
              {i < 3 && <div style={{ width: 12, height: 1, background: T.border, flexShrink: 0 }} />}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: T.mute, marginTop: 10 }}>Each step fires automatically via CRM. Upsell: "We noticed your gutters need attention." Referral: "Know a neighbor? Your next month is free." Review: Google review link.</div>
      </div></FadeIn>

      {/* Enrollment */}
      <FadeIn delay={150}><div style={{ background: T.card, borderRadius: 16, padding: 22, boxShadow: T.shadow }}>
        <div style={{ fontSize: 11, color: T.mute, fontWeight: 500, letterSpacing: .5, marginBottom: 14 }}>MAINTENANCE</div>
        {enrolled ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ fontSize: 20, color: T.green }}>{"\u2713"}</div><div><div style={{ fontSize: 16, fontWeight: 600, color: T.text }}>{plan} Plan</div><div style={{ fontSize: 14, color: T.sub }}>${plan === "Annual" ? 45 : 25}/mo · Annual + post-storm checks</div></div></div>
        ) : (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              {[{p:"Annual",price:45,d:"Annual + post-storm checks"},{p:"Semi-Annual",price:25,d:"Twice yearly + post-storm"}].map(pl => (
                <div key={pl.p} onClick={() => setPlan(pl.p)} style={{ flex: 1, padding: 16, borderRadius: 14, border: "2px solid " + (plan === pl.p ? T.accent : T.border), cursor: "pointer", textAlign: "center" }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: T.text }}>${pl.price}<span style={{ fontSize: 14, color: T.mute, fontWeight: 500 }}>/mo</span></div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.sub, marginTop: 4 }}>{pl.p}</div>
                  <div style={{ fontSize: 11, color: T.mute, marginTop: 2 }}>{pl.d}</div>
                </div>
              ))}
            </div>
            <button onClick={() => setEnrolled(true)} style={{ width: "100%", background: T.green, color: "#fff", border: "none", borderRadius: 14, padding: 14, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Enroll in {plan}</button>
          </div>
        )}
      </div></FadeIn>
    </div>
  );
}

/* ── App ── */
function App() {
  const [started, setStarted] = useState(true);
  const [tab, setTab] = useState("dashboard");
  const [detail, setDetail] = useState(null);
  const [editCamp, setEditCamp] = useState(null);
  const [pipelineCat, setPipelineCat] = useState(null);
  const [showStorm, setShowStorm] = useState(false);
  const [riskDetail, setRiskDetail] = useState(null);
  const [replies, setReplies] = useState(REPLIES_INIT);
  const unread = replies.filter(r => !r.done).length;

  function goTab(t) { setTab(t); setDetail(null); setEditCamp(null); setPipelineCat(null); setShowStorm(false); setRiskDetail(null); }

  if (!started) return <div style={{ minHeight: "100vh", background: T.bg, fontFamily: T.font }}><Opener onStart={() => setStarted(true)} /></div>;

  function content() {
    if (detail) return <DetailView c={detail} onBack={() => setDetail(null)} />;
    if (riskDetail) return <AtRiskDetail member={riskDetail} onBack={() => setRiskDetail(null)} />;
    if (editCamp) return <CampaignEdit campaign={editCamp} onBack={() => setEditCamp(null)} />;
    if (pipelineCat) return <PipelineDetail cat={pipelineCat} onBack={() => setPipelineCat(null)} />;
    if (showStorm) return <StormView onBack={() => setShowStorm(false)} />;
    if (tab === "campaigns") return <CampaignsView onEdit={setEditCamp} />;
    if (tab === "responses") return <ResponsesView replies={replies} setReplies={setReplies} onSelect={setDetail} />;
    return <Dashboard onSelect={setDetail} onPipeline={setPipelineCat} onStorm={() => setShowStorm(true)} onRiskSelect={setRiskDetail} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: T.font, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 52, background: "rgba(255,255,255,0.88)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderBottom: ".5px solid rgba(0,0,0,.06)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", position: "sticky", top: 0, zIndex: 100 }}>
        <div onClick={() => goTab("dashboard")} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <img src={LIFELINE_LOGO} alt="Lifeline Roofing" style={{ height: 40, objectFit: "contain" }} />
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[{id:"dashboard",label:"Dashboard"},{id:"campaigns",label:"Campaigns"},{id:"responses",label:"Responses",badge:unread}].map(t => (
            <button key={t.id} onClick={() => goTab(t.id)} style={{ padding: "6px 16px", borderRadius: 980, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500, background: tab === t.id && !detail && !editCamp && !pipelineCat && !showStorm && !riskDetail ? "rgba(0,0,0,.05)" : "transparent", color: tab === t.id && !detail && !editCamp && !pipelineCat && !showStorm && !riskDetail ? T.text : T.sub, position: "relative" }}>
              {t.label}
              {t.badge > 0 && <span style={{ position: "absolute", top: -1, right: -1, width: 16, height: 16, borderRadius: 8, background: T.red, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{t.badge}</span>}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 9, color: T.mute, fontWeight: 500 }}>Powered by</span>
          <img src={EVIOS_LOGO} alt="Evios" style={{ height: 12, objectFit: "contain" }} />
        </div>
      </div>
      <div style={{ flex: 1, padding: "32px 40px 80px" }}>{content()}</div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
