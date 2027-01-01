# Manhwa Takip

Okuduğum manhwaları ve kaldığım bölümü takip ettiğim site. Telefonda ana ekrana eklenince uygulama gibi açılır.

Giriş yapılınca liste Firebase'de saklanır ve yalnızca sahibinin hesabı okuyup yazabilir. Yeni hesap açma kapalıdır. Katalog bilgileri [MangaBaka](https://mangabaka.org)'dan gelir, o yanıt vermezse [Kitsu](https://kitsu.app) kullanılır.

## index.html değişirse

Sayfa yalnızca kendi kodunu çalıştırır (Content-Security-Policy). `<script>` içi her değiştiğinde özeti yenile, yoksa site açılmaz:

```
node ozet.mjs
```
