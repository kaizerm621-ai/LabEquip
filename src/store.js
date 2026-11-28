import {useState,useEffect} from 'react'
const KEY='labequip.v1'
const img=c=>`/img/${c}.jpg`

export const seed={
 auth:null, // null = belum login (tampilkan login page)
 student:{
  name:'Ahmad Fauzi',
  nim:'220102045',
  role:'Mahasiswa',
  prodi:'S1 Teknik Elektro / PTI',
  email:'ahmad.fauzi@student.univ.ac.id',
  phone:'+62 821-4455-8890',
  avatar:'AF'
 },
 assets:[
  {
   code:'ELK-OSC-001',
   name:'Oscilloscope TBS1000 Tektronix',
   cat:'Alat Ukur',
   loc:'Lab Instrumentasi • Rak A-01',
   stock:12,
   cond:'Baik',
   st:'Tersedia',
   spec:'Bandwidth 50 MHz, 2 Channel, 1 GS/s Real-time Sampling, 7 inch WVGA Color Display',
   accessories:['2x Probe Pasif 10X', 'Kabel Daya AC Grounded', 'Kabel BNC to Alligator Clip', 'Buku Petunjuk Operasional'],
   rules:'Wajib didampingi asisten saat pertama kali menyalakan. Dilarang melepas kabel ground secara paksa.'
  },
  {
   code:'ELK-ESP-015',
   name:'Kit IoT ESP32 & Sensor Pack',
   cat:'Mikrokontroler',
   loc:'Lab Elektronika • Lemari B-02',
   stock:15,
   cond:'Baik',
   st:'Tersedia',
   spec:'NodeMCU ESP-WROOM-32 30-Pin, OLED Display 0.96 inch, DHT22, Ultrasonic HC-SR04, MQ-2, Relay Module',
   accessories:['Modul ESP32 DevKit v1', 'Breadboard 830 Titik', '40x Kabel Jumper Male-Female', 'Kabel Micro-USB Data'],
   rules:'Dilarang menghubungkan pin GPIO 5V secara terbalik. Kembalikan sensor dalam kotak kompartemen aslinya.'
  },
  {
   code:'INS-MUL-004',
   name:'Multimeter Digital Fluke 87V',
   cat:'Alat Ukur',
   loc:'Lab Instrumentasi • Rak A-04',
   stock:3,
   cond:'Baik',
   st:'Terbatas',
   spec:'True-RMS Industrial Multimeter, 1000V AC/DC, 10A Current, Akurasi 0.05%, Backlight Layar Ganda',
   accessories:['TL75 Hard Point Test Lead Set', 'AC175 Alligator Clips', 'Holster Pelindung Kuning Fluke', 'Probe Suhu 80BK-A'],
   rules:'Pastikan skala selektor sesuai besaran ukur sebelum probe dihubungkan ke sumber tegangan tinggi.'
  },
  {
   code:'JAR-RTR-008',
   name:'Router MikroTik RB951Ui-2HnD',
   cat:'Jaringan',
   loc:'Lab Jaringan • Rak C-02',
   stock:0,
   cond:'Baik',
   st:'Dipinjam',
   spec:'CPU Atheros 600MHz, 128MB RAM, 5x Fast Ethernet, High Power 2.4GHz 1000mW Wireless AP, RouterOS L4',
   accessories:['Adaptor Daya 24V 0.8A', 'Kabel UTP Cat5e 1.5m', 'Bracket Wallmount'],
   rules:'Dilarang mengubah default login credentials laboratorium sebelum disetujui Dosen / Laboran Jaringan.'
  },
  {
   code:'MUL-PRJ-002',
   name:'Proyektor Epson EB-X500',
   cat:'Komputer & Proyektor',
   loc:'Ruang Alat Utama • Lemari D-01',
   stock:5,
   cond:'Baik',
   st:'Tersedia',
   spec:'3600 Lumens, Resolusi XGA 1024x768, 3LCD Technology, Contrast Ratio 16.000:1, HDMI & VGA Input',
   accessories:['Kabel HDMI 3 Meter', 'Kabel Power 3 Pin', 'Remote Control + Baterai', 'Tas Jinjing Epson'],
   rules:'Biarkan kipas pendingin mati sepenuhnya sebelum mencabut kabel daya dari stopkontak.'
  },
  {
   code:'ELK-FGN-003',
   name:'Function Generator GW Instek',
   cat:'Alat Ukur',
   loc:'Lab Elektronika • Meja Uji 2',
   stock:0,
   cond:'Rusak Ringan',
   st:'Perbaikan',
   spec:'Rentang Frekuensi 0.1Hz ~ 3MHz (Sine, Triangle, Square), Duty Cycle Control, TTL/CMOS Output',
   accessories:['Kabel Power', 'Kabel BNC to BNC Clip'],
   rules:'Sedang dalam penanganan vendor servis. Tidak dapat dipinjam untuk sementara waktu.'
  }
 ].map(a=>({...a,img:img(a.code)})),
 loans:[
  {
   id:1,
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Kit IoT ESP32 & Sensor Pack',
   qty:1,
   code:'ELK-ESP-015',
   date:'18 Nov 2026 • 08:30 WIB',
   dueDate:'25 Nov 2026',
   st:'Menunggu',
   purpose:'Praktikum Sistem Tertanam & Pemrograman IoT',
   note:'Menunggu validasi jadwal dan asisten lab'
  },
  {
   id:2,
   who:'Dr. Ir. H. Rahmat, M.T.',
   meta:'Dosen Pengampu',
   tool:'Oscilloscope TBS1000 Tektronix',
   qty:2,
   code:'ELK-OSC-001',
   date:'17 Nov 2026 • 13:00 WIB',
   dueDate:'24 Nov 2026',
   st:'Siap Ambil',
   purpose:'Demonstrasi Kuliah Sinyal & Sistem',
   note:'Alat sudah disiapkan di meja verifikasi Lab'
  },
  {
   id:3,
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Multimeter Digital Fluke 87V',
   qty:1,
   code:'INS-MUL-004',
   date:'15 Nov – 22 Nov 2026',
   dueDate:'22 Nov 2026',
   st:'Dipinjam',
   purpose:'Tugas Mandiri Instrumentasi Elektronika',
   note:'Tenggat 22 Nov 2026 (6 Hari Lagi)'
  },
  {
   id:4,
   who:'Dani Kurniawan',
   meta:'NIM: 2202501 • Mahasiswa',
   tool:'Function Generator GW Instek',
   qty:1,
   code:'ELK-FGN-003',
   date:'10 Nov 2026',
   dueDate:'17 Nov 2026',
   st:'Ditolak',
   purpose:'Pengujian Karakteristik Filter Analog',
   note:'Alasan: Alat sedang dalam perbaikan dan kalibrasi'
  },
  {
   id:5,
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Proyektor Epson EB-X500',
   qty:1,
   code:'MUL-PRJ-002',
   date:'28 Nov 2026 • 09:00 WIB',
   dueDate:'28 Nov 2026 (17:00 WIB)',
   st:'Siap Ambil',
   purpose:'Seminar Hasil Praktikum Terpadu Lab PTI',
   note:'Telah disetujui Laboran • Silakan tunjukkan QR di loket'
  }
 ],
 returns:[
  {
   id:'#RET-2026-041',
   who:'Siska Amelia',
   meta:'NIM: 2202540 • Mahasiswa PTI',
   tool:'Multimeter Digital Fluke 87V',
   code:'INS-MUL-004',
   qty:'1 Unit • Rak A-04',
   due:'Tenggat 22 Nov 2026',
   back:'Kembali 22 Nov 2026',
   cond:'Kondisi Baik (Lolos Scan QR)',
   st:'Selesai',
   fine:0
  },
  {
   id:'#RET-2026-042',
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Kit IoT ESP32 & Sensor Pack',
   code:'ELK-ESP-015',
   qty:'1 Unit • Lab Elektronika',
   due:'Tenggat 20 Nov 2026',
   back:'Kembali 23 Nov 2026',
   cond:'1 Unit Sensor Retak / Hilang',
   st:'Terlambat',
   fine:15000
  },
  {
   id:'#RET-2026-040',
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Oscilloscope TBS1000 Tektronix',
   code:'ELK-OSC-001',
   qty:'1 Unit • Lab Instrumentasi',
   due:'Tenggat 14 Nov 2026',
   back:'Kembali 14 Nov 2026',
   cond:'Lengkap dengan 2 probe dan kabel power',
   st:'Selesai',
   fine:0
  },
  {
   id:'#RET-2026-043',
   who:'Dr. Ir. H. Rahmat, M.T.',
   meta:'Dosen Pengampu',
   tool:'Oscilloscope TBS1000 Tektronix',
   code:'ELK-OSC-001',
   qty:'2 Unit • Lab Instrumentasi',
   due:'Tenggat 21 Nov 2026',
   back:'Serah-terima 16:00 WIB',
   cond:'Menunggu Scan QR Pengembalian',
   st:'Menunggu',
   fine:0
  }
 ],
 reports:[
  {
   id:'#LKP-2026-012',
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Kit IoT ESP32 & Sensor Pack',
   code:'ELK-ESP-015',
   issue:'Sensor DHT22 retak/pecah soket saat pengembalian praktikum',
   severity:'Sedang',
   date:'23 Nov 2026',
   decision:'Ganti Rugi / Penggantian Komponen Serupa',
   st:'Proses',
   progress:'Proses Pengadaan Suku Cadang'
  },
  {
   id:'#LKP-2026-011',
   who:'Kelompok 2',
   meta:'Laboran • Lab Elektronika',
   tool:'Function Generator GW Instek',
   code:'ELK-FGN-003',
   issue:'Komponen internal korsleting / mati daya',
   severity:'Berat',
   date:'18 Nov 2026',
   decision:'Servis Eksternal / Perbaikan Teknisi Ahli',
   st:'Perbaikan',
   progress:'Dalam Perbaikan di Vendor (Est. 5 Hari)'
  },
  {
   id:'#LKP-2026-009',
   who:'Ahmad Fauzi',
   meta:'NIM: 220102045 • Mahasiswa',
   tool:'Multimeter Digital Fluke 87V',
   code:'INS-MUL-004',
   issue:'Klip pengunci baterai bagian belakang longgar',
   severity:'Ringan',
   date:'10 Nov 2026',
   decision:'Perbaikan Internal & Bebas Sanksi',
   st:'Selesai',
   progress:'Selesai & Diperbaiki Teknisi Lab'
  }
 ],
 notifications:[
  {
   id:1,
   target:'mahasiswa',
   who:'Ahmad Fauzi',
   title:'Peminjaman Disetujui Laboran',
   message:'Pengajuan Proyektor Epson EB-X500 telah disetujui. Silakan tunjukkan tiket QR di loket serah-terima.',
   time:'28 Nov 2026 • 09:15 WIB',
   read:false,
   type:'approved',
   link:'m-peminjaman'
  },
  {
   id:2,
   target:'mahasiswa',
   who:'Ahmad Fauzi',
   title:'Pengingat Tenggat Pengembalian',
   message:'Multimeter Digital Fluke 87V jatuh tempo pada 22 Nov 2026. Mohon kembalikan tepat waktu untuk menghindari denda.',
   time:'21 Nov 2026 • 10:00 WIB',
   read:false,
   type:'reminder',
   link:'m-peminjaman'
  },
  {
   id:3,
   target:'mahasiswa',
   who:'Ahmad Fauzi',
   title:'Pembaruan Laporan Kendala #LKP-2026-012',
   message:'Laporan sensor DHT22 telah diverifikasi. Keputusan: Penggantian komponen serupa disetujui Kepala Lab.',
   time:'24 Nov 2026 • 14:30 WIB',
   read:true,
   type:'report',
   link:'m-riwayat'
  }
 ],
 settings:{
  name:'Kelompok 2 — Asisten Laboran',
  unit:'Laboratorium Teknik Elektro & PTI',
  email:'laboran.pti@unsulbar.ac.id',
  maxDays:'7 Hari (Sesuai SOP Lab Elektro)',
  fineLate:5000,
  fineLost:150000,
  reminder:'H-1 sebelum jatuh tempo',
  autoValidate:true,
  theme:'Terang',
  notif:true
 }
}

export function useStore(){
 const [toasts,setToasts]=useState([])

 const toast=(message,type='ok',title='')=>{
  const id=Date.now()+Math.random()
  setToasts(prev=>[...prev,{id,message,type,title}])
  setTimeout(()=>{
   setToasts(prev=>prev.filter(t=>t.id!==id))
  },3500)
 }

 const dismissToast=(id)=>{
  setToasts(prev=>prev.filter(t=>t.id!==id))
 }

 const [s,set]=useState(()=>{
  try{
   const saved=localStorage.getItem(KEY)
   if(!saved) return seed
   const parsed=JSON.parse(saved)
   return {
    ...seed,
    ...parsed,
    student:seed.student,
    notifications:parsed.notifications||seed.notifications
   }
  }catch{
   return seed
  }
 })

 useEffect(()=>{
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
 },[s])

 const up=(k,fn)=>set(p=>({...p,[k]:typeof fn==='function'?fn(p[k]):fn}))
 const login=(authData)=>set(p=>({...p,auth:authData}))
 const logout=()=>set(p=>({...p,auth:null}))

 const addNotification=(notif)=>{
  set(p=>({
   ...p,
   notifications:[
    {
     id:Date.now(),
     time:new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+' WIB',
     read:false,
     ...notif
    },
    ...(p.notifications||[])
   ]
  }))
 }

 const markNotificationRead=(id)=>{
  set(p=>({
   ...p,
   notifications:(p.notifications||[]).map(n=>n.id===id?{...n,read:true}:n)
  }))
 }

 const markAllNotificationsRead=()=>{
  set(p=>({
   ...p,
   notifications:(p.notifications||[]).map(n=>({...n,read:true}))
  }))
 }

 return {
  s,
  up,
  login,
  logout,
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  toasts,
  toast,
  dismissToast,
  reset:()=>{
   localStorage.removeItem(KEY)
   set(seed)
  }
 }
}
