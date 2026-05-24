# Salon-themed images from Pexels (free license)
$base = "https://images.pexels.com/photos"
$q = "?auto=compress&cs=tinysrgb"

$map = @{
  "hero/hero-bg.jpg"       = "$base/7750099/pexels-photo-7750099.jpeg$q&w=1920"
  "hero/showcase-1.jpg"    = "$base/3992870/pexels-photo-3992870.jpeg$q&w=700"
  "hero/showcase-2.jpg"    = "$base/2072453/pexels-photo-2072453.jpeg$q&w=700"
  "hero/showcase-3.jpg"    = "$base/3993448/pexels-photo-3993448.jpeg$q&w=700"
  "services/hair-styling.jpg"  = "$base/3992656/pexels-photo-3992656.jpeg$q&w=800"
  "services/hair-coloring.jpg" = "$base/852874/pexels-photo-852874.jpeg$q&w=800"
  "services/bridal-makeup.jpg" = "$base/2533265/pexels-photo-2533265.jpeg$q&w=800"
  "services/skincare.jpg"      = "$base/1456613/pexels-photo-1456613.jpeg$q&w=800"
  "services/nails.jpg"         = "$base/3785148/pexels-photo-3785148.jpeg$q&w=800"
  "services/spa.jpg"           = "$base/5069432/pexels-photo-5069432.jpeg$q&w=800"
  "gallery/1.jpg" = "$base/8068352/pexels-photo-8068352.jpeg$q&w=600"
  "gallery/2.jpg" = "$base/7750099/pexels-photo-7750099.jpeg$q&w=600"
  "gallery/3.jpg" = "$base/3738347/pexels-photo-3738347.jpeg$q&w=600"
  "gallery/4.jpg" = "$base/3373736/pexels-photo-3373736.jpeg$q&w=600"
  "gallery/5.jpg" = "$base/3785148/pexels-photo-3785148.jpeg$q&w=600"
  "gallery/6.jpg" = "$base/3865679/pexels-photo-3865679.jpeg$q&w=600"
  "gallery/7.jpg" = "$base/2533265/pexels-photo-2533265.jpeg$q&w=600"
  "gallery/8.jpg" = "$base/965989/pexels-photo-965989.jpeg$q&w=600"
  "about/1.jpg" = "$base/7750099/pexels-photo-7750099.jpeg$q&w=700"
  "about/2.jpg" = "$base/8068352/pexels-photo-8068352.jpeg$q&w=700"
  "about/3.jpg" = "$base/3865679/pexels-photo-3865679.jpeg$q&w=700"
  "testimonials/1.jpg" = "$base/774909/pexels-photo-774909.jpeg$q&w=400"
  "testimonials/2.jpg" = "$base/1181519/pexels-photo-1181519.jpeg$q&w=400"
  "testimonials/3.jpg" = "$base/1587009/pexels-photo-1587009.jpeg$q&w=400"
  "testimonials/4.jpg" = "$base/1462637/pexels-photo-1462637.jpeg$q&w=400"
  "products/1.jpg" = "$base/3685530/pexels-photo-3685530.jpeg$q&w=500"
  "products/2.jpg" = "$base/4041392/pexels-photo-4041392.jpeg$q&w=500"
  "products/3.jpg" = "$base/2533265/pexels-photo-2533265.jpeg$q&w=500"
  "products/4.jpg" = "$base/3785148/pexels-photo-3785148.jpeg$q&w=500"
  "membership/1.jpg" = "$base/3373736/pexels-photo-3373736.jpeg$q&w=600"
  "membership/2.jpg" = "$base/5069432/pexels-photo-5069432.jpeg$q&w=600"
  "membership/3.jpg" = "$base/2533265/pexels-photo-2533265.jpeg$q&w=600"
  "branches/1.jpg" = "$base/7750099/pexels-photo-7750099.jpeg$q&w=600"
  "branches/2.jpg" = "$base/3992870/pexels-photo-3992870.jpeg$q&w=600"
  "branches/3.jpg" = "$base/8068352/pexels-photo-8068352.jpeg$q&w=600"
  "offer.jpg" = "$base/965989/pexels-photo-965989.jpeg$q&w=1600"
  "booking.jpg" = "$base/3993459/pexels-photo-3993459.jpeg$q&w=800"
  "before-after/before.jpg" = "$base/1139743/pexels-photo-1139743.jpeg$q&w=800"
  "before-after/after.jpg"  = "$base/965989/pexels-photo-965989.jpeg$q&w=800"
  "stylists/1.jpg" = "$base/3993456/pexels-photo-3993456.jpeg$q&w=400"
  "stylists/2.jpg" = "$base/3993449/pexels-photo-3993449.jpeg$q&w=400"
  "stylists/3.jpg" = "$base/1813270/pexels-photo-1813270.jpeg$q&w=400"
  "reels/1.jpg" = "$base/3992870/pexels-photo-3992870.jpeg$q&w=400"
  "reels/2.jpg" = "$base/3993448/pexels-photo-3993448.jpeg$q&w=400"
  "reels/3.jpg" = "$base/6697239/pexels-photo-6697239.jpeg$q&w=400"
  "reels/4.jpg" = "$base/965989/pexels-photo-965989.jpeg$q&w=400"
}

$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
$root = Join-Path $PSScriptRoot "..\public\images"

foreach ($entry in $map.GetEnumerator()) {
  $out = Join-Path $root $entry.Key
  $dir = Split-Path $out -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  curl.exe -fsSL -A $ua -L $entry.Value -o $out
  if ((Test-Path $out) -and (Get-Item $out).Length -gt 5000) {
    Write-Host "OK  $($entry.Key)"
  } else {
    Write-Host "FAIL $($entry.Key)"
  }
  Start-Sleep -Milliseconds 400
}
