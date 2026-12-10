# Blog image migration (REQUIRED before cancelling Squarespace)

The 9 posts migrated from oscarmikols.com still load their imagery from
Squarespace's CDN (`images.squarespace-cdn.com` / `static1.squarespace.com`,
allowed in `next.config.ts`).

There are **36 images** across the 9 posts.

**These images go dark the moment the Squarespace subscription lapses.**
Every URL below must be re-hosted on Backblaze B2 before that happens.

## How to fix

1. Download each image below (they are all still live while Squarespace is up).
2. Upload to B2 under `Galleries/blog/<post-slug>/`.
3. In the post's file under `src/content/blog/posts/`, replace the absolute
   Squarespace URL with `getAssetUrl("Galleries/blog/<slug>/<file>", "/images/blog/<slug>/<file>")`.
4. Once no post references Squarespace, drop both Squarespace entries from
   `images.remotePatterns` in `next.config.ts`.

---

### `a-speakeasy-downstairs-lakeside-custom-homes-renovation` — 3 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/254e76f9-c9b2-48c5-9a9a-3c8707469a06/Screenshot+2026-11-14+at+9.53.48%E2%80%AFAM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/13f66cbb-26e2-454c-90c2-8ade5daa85aa/Screenshot+2026-11-14+at+9.55.09%E2%80%AFAM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/d011c017-c857-4d74-aa32-c670e94dd95b/Screenshot+2026-11-14+at+9.57.38%E2%80%AFAM.png

### `ben-maurer-building-a-trades-business-that-lasts` — 2 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1788111753363-D26UUBIMCZY3DV15YUJH/Maurer+Power.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/da4213ec-d4c8-4145-ab09-3a317865ea54/Ben+Maurer+-+Reel+Cover+1.png

### `complete-guide-to-real-estate-photography-for-realtors` — 7 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1773967651510-6EVM2IAL0OAJCUO7HSKK/Screenshot+2026-03-19+at+8.47.22%E2%80%AFPM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/aace0c3d-6b4b-44a3-a204-992ac2461221/DSC09102-Pano.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1687444987006-KQ027W6UH7BFY2RCOGND/DSC021391.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/9278bc39-c0d0-4ba5-a9d4-7eb06fc39906/Screenshot+2025-11-09+at+9.25.38%E2%80%AFAM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/a390ef39-cce3-457c-a90d-ff650550f1cd/Screenshot+2025-11-29+at+1.34.40%E2%80%AFPM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/85e41c14-d49e-49cc-9c8d-45f818cbba6d/DSC00915-Edit_Email+Marketing.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/38316d95-113d-48f8-8f40-fb75573c2308/drone-2.jpg

### `social-media-marketing-for-realtors-builders-designers-and-restaurants` — 7 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1774386907125-S4BFZOLKJ7W6KQDA0JCD/DSC08448.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1a7e4249-0477-4c55-8abe-7d23bf95b25a/DSC05632.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/8caafb5e-ca0b-4036-a384-c8e0cf2f2697/IMG_3462.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1753490561943-W1SCFAN633Q40GOEHE50/DSC02804-Edit.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/5bfc2d7e-21d0-4f34-a603-1071ac05b439/ommedia-17.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/fb79c97d-cd19-4994-9257-580b266ce1f7/DSC05706.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/61c65bd0-49c1-4737-b6f8-8658e7f70b82/DSC01868.jpg

### `stephen-turbyfill-great-remodel-vs-expensive-mistake` — 4 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1788110826976-WIJVUPZZT4CJ3HUY96YY/Screenshot+2026-08-30+at+1.27.04%E2%80%AFPM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/7cd1adfd-2ac5-489b-847f-f3cdf97a389e/Screenshot+2026-08-30+at+1.22.21%E2%80%AFPM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/46f4169c-59ce-4d3c-bb0f-23cf2a8ce0af/Screenshot+2026-08-30+at+1.25.06%E2%80%AFPM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/4c9f0b86-4e41-4dc4-9a76-dab800a694ff/Screenshot+2026-08-30+at+1.25.30%E2%80%AFPM.png

### `why-custom-millwork-is-a-top-luxury-home-investment` — 2 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1782421389361-8F66LBJ1BD7O0K0YMAN2/ChatGPT+Image+Jun+25%2C+2026%2C+09_38_51+AM.png
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/f35fa813-6bcd-4500-b971-681a4f552616/Freedom+millwork.webp

### `why-hotels-need-professional-photography-to-increase-bookings` — 6 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1772625243160-KWGIZGGOQZS9B7WD3N5F/DJI_20260107173550_0280_D.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/d0be1658-eb6f-442f-b8b7-d9363c0fff38/DSC00711.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/0ad1b407-6ff9-4817-8890-51ca553c799d/DJI_0256.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/279e0cb5-8733-4cd5-a0ea-4b88fca7c505/DSC08463.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/84b86d3e-dd98-4627-9175-dbfabdc49ae9/DSC01305-Edit.jpeg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/430f15ff-9d8f-4878-b657-f06d90b22df4/cancun-1.jpg

### `why-interior-designers-need-professional-photography` — 4 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1773316454020-90W9AJFDIMDYA6P8RFTG/DSC09416-Edit.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/32e9d4bd-6b8b-4d4d-b1dd-4f73092bdfb6/DSC01530-Edit.jpeg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/61b2164c-ee25-47d9-b358-7455a7ed97ea/DSC00945-Edit.jpg
- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/cd5be4d7-2a89-48e6-9780-e512e724ed4a/DSC06166.jpg

### `why-professional-real-estate-photography-sells-homes-faster-in-bucks-county` — 1 image(s)

- https://images.squarespace-cdn.com/content/v1/6145258ff529975ae29e94a2/1772598540198-I19VPSBSKQH3ICXNQVNG/Screenshot+2026-03-03+at+10.03.13%E2%80%AFAM.png
