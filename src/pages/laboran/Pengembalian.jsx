import {useState} from 'react'
import {ScanLine,CheckCircle,AlertTriangle,Clock,DollarSign} from 'lucide-react'
import {Btn,Badge,SearchBox,Tabs,PageHead,Pager,Modal,Field,EmptyState,DeadlineBadge} from '../../components/ui.jsx'
import Table,{Td,Who} from '../../components/Table.jsx'

const rp=n=>'Rp '+Number(n||0).toLocaleString('id-ID')
const tabs=[
  ['all','Semua'],
  ['Menunggu','Pengembalian Hari Ini'],
  ['Terlambat','Terlambat & Denda'],
  ['Selesai','Selesai']
]

const T={
  Selesai:['ok','Selesai (Tuntas)'],
  Terlambat:['bad','Terlambat / Denda'],
  Menunggu:['warn','Menunggu Loket']
}

export default function Pengembalian({store:{s,up,toast}}){
  const [q,setQ]=useState('')
  const [tab,setTab]=useState('all')
  const [activeModal,setActiveModal]=useState(null)
  const [days,setDays]=useState(0)
  const [lost,setLost]=useState(0)
  const [condNotes,setCondNotes]=useState('Kondisi fisik baik dan lengkap')
  const [scanModal,setScanModal]=useState(false)

  const fineLate=Number(s.settings?.fineLate)||5000
  const fineLost=Number(s.settings?.fineLost)||150000
  const totalFine=days*fineLate + lost*fineLost

  const openProcessModal=(ret)=>{
    setActiveModal(ret)
    // Check if ret has existing fine or late status
    const initialDays=ret.st==='Terlambat'&&ret.fine ? Math.round(ret.fine/fineLate) : 0
    setDays(initialDays)
    setLost(0)
    setCondNotes(ret.cond||'Kondisi fisik baik dan probe lengkap')
  }

  const handleFinish=()=>{
    if(!activeModal) return
    const isLate=totalFine>0||days>0
    const finalCond=lost>0 ? `${lost} Unit Aksesori Rusak/Hilang` : condNotes.trim()||'Kondisi fisik baik'

    up('returns',a=>(a||[]).map(r=>r.id===activeModal.id?{
      ...r,
      st:isLate?'Terlambat':'Selesai',
      fine:totalFine,
      cond:finalCond,
      back:`Kembali ${new Date().toLocaleDateString('id-ID')} (Diverifikasi)`
    }:r))

    if(toast) toast(`Pengembalian ${activeModal.id} (${activeModal.tool}) selesai diproses. ${totalFine>0?`Denda: ${rp(totalFine)}`:''}`, 'ok', 'Pengembalian Selesai')
    setActiveModal(null)
    setDays(0)
    setLost(0)
  }

  const handleQuickScanSimulate=(ret)=>{
    setScanModal(false)
    openProcessModal(ret)
    if(toast) toast(`QR Aset ${ret.code} terbaca. Membuka form verifikasi pengembalian.`, 'info', 'QR Terdeteksi')
  }

  const countByTab=(k)=>{
    if(k==='all') return (s.returns||[]).length
    return (s.returns||[]).filter(r=>r.st===k).length
  }

  const list=(s.returns||[]).filter(r=>{
    const matchTab=tab==='all'||r.st===tab
    const matchQ=(r.who+r.id+r.code+r.tool+(r.cond||'')).toLowerCase().includes(q.toLowerCase())
    return matchTab&&matchQ
  })

  return(
    <>
      <PageHead
        title="PENCATATAN PENGEMBALIAN & KONDISI"
        sub="Verifikasi pemindaian QR aset saat dikembalikan, periksa kelengkapan fisik, dan kalkulasi denda keterlambatan/kerusakan"
        action={
          <Btn onClick={()=>setScanModal(true)}>
            <ScanLine size={15}/> Scan Pengembalian (QR)
          </Btn>
        }
      />

      {/* Search & Tabs */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-5 bg-white p-4 rounded-card border border-line/70">
        <SearchBox
          value={q}
          onChange={setQ}
          ph="Cari nama peminjam, ID transaksi (#RET), alat..."
        />
        <Tabs
          value={tab}
          onChange={setTab}
          items={tabs.map(([k,l])=>[k,`${l} (${countByTab(k)})`])}
        />
      </div>

      {/* Main Table */}
      <Table heads={['ID TRANSAKSI','PEMINJAM & NIM','DETAIL ALAT','TENGGAT VS KEMBALI','PEMERIKSAAN FISIK & QC','STATUS & DENDA','AKSI OPERASIONAL']}>
        {list.map(r=>{
          const isFinished=r.st==='Selesai'
          const isLate=r.st==='Terlambat'||Number(r.fine)>0
          return(
            <tr key={r.id} className="hover:bg-canvas/50 transition">
              <Td className="font-mono text-xs font-bold text-plum-900">
                {r.id}
              </Td>
              <Td>
                <Who a={r.who} b={r.meta||'Mahasiswa PTI'}/>
              </Td>
              <Td>
                <p className="font-bold text-plum-900">{r.tool}</p>
                <p className="text-xs text-plum-500 font-medium">
                  <span className="font-mono font-bold text-plum-700">{r.code}</span> • {r.qty}
                </p>
              </Td>
              <Td className="text-xs">
                <p className="text-plum-500">{r.due}</p>
                <p className="font-semibold text-plum-900 mt-0.5">{r.back}</p>
              </Td>
              <Td className="text-xs font-medium text-plum-800 max-w-xs">
                {r.cond}
              </Td>
              <Td>
                <Badge t={T[r.st]?.[0]||'mute'}>
                  {isLate ? `Terlambat (${rp(r.fine)})` : T[r.st]?.[1]||r.st}
                </Badge>
              </Td>
              <Td>
                {isFinished?(
                  <Btn v="ghost" className="text-xs py-1.5 px-3" onClick={()=>openProcessModal(r)}>
                    Lihat Berita Acara
                  </Btn>
                ):(
                  <Btn className="text-xs py-1.5 px-3 shadow-xs" onClick={()=>openProcessModal(r)}>
                    {r.st==='Menunggu'?'Scan & Verifikasi':'Proses Kembali'}
                  </Btn>
                )}
              </Td>
            </tr>
          )
        })}
      </Table>

      {list.length===0&&(
        <EmptyState
          title="Tidak ada riwayat pengembalian pada tab ini"
          desc="Tidak ditemukan arsip pengembalian dengan kriteria pencarian yang Anda tentukan."
          onReset={()=>{setQ('');setTab('all')}}
          resetText="Reset Semua Filter"
        />
      )}

      <Pager text={`Menampilkan 1–${list.length} dari ${(s.returns||[]).length} transaksi pengembalian`}/>

      {/* MODAL PROSES PENGEMBALIAN & KALKULASI DENDA */}
      {activeModal&&(
        <Modal
          title={`Pemeriksaan Fisik Pengembalian: ${activeModal.id}`}
          onClose={()=>setActiveModal(null)}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-panel border border-line/60 text-xs">
              <p className="font-extrabold text-plum-900">{activeModal.tool} ({activeModal.code})</p>
              <p className="text-plum-600 mt-0.5">Peminjam: <b className="text-plum-800">{activeModal.who}</b> ({activeModal.meta})</p>
              <p className="text-plum-500 mt-0.5">{activeModal.due}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Hari Keterlambatan"
                type="number"
                min="0"
                value={days}
                onChange={e=>setDays(Math.max(0, parseInt(e.target.value,10)||0))}
                helper={`Tarif: ${rp(fineLate)}/hari`}
              />

              <Field
                label="Unit Rusak Berat / Hilang"
                type="number"
                min="0"
                value={lost}
                onChange={e=>setLost(Math.max(0, parseInt(e.target.value,10)||0))}
                helper={`Tarif: ${rp(fineLost)}/unit`}
              />
            </div>

            <label className="block text-xs font-bold text-plum-700">
              Catatan Pemeriksaan Fisik & QC
              <input
                type="text"
                value={condNotes}
                onChange={e=>setCondNotes(e.target.value)}
                placeholder="Contoh: Lengkap dengan kabel power dan probe uji"
                className="mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium outline-none text-plum-900 focus:border-plum-600 transition"
              />
            </label>

            {/* Total fine calculation box */}
            <div className="rounded-xl bg-white border border-line/70 p-3.5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-plum-700">Total Kompensasi Denda</p>
                <p className="text-[11px] text-plum-500">
                  {days>0?`${days} hari terlambat`:''} {lost>0?`• ${lost} unit hilang`:''} {totalFine===0?'Bebas Denda':''}
                </p>
              </div>
              <span className={`text-base font-black ${totalFine>0?'text-rose-700':'text-emerald-700'}`}>
                {rp(totalFine)}
              </span>
            </div>

            <div className="flex gap-3 pt-2">
              <Btn v="ghost" className="flex-1" onClick={()=>setActiveModal(null)}>
                Batal
              </Btn>
              <Btn className="flex-1" onClick={handleFinish}>
                Selesaikan Pengembalian
              </Btn>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL SCAN PENGEMBALIAN QR */}
      {scanModal&&(
        <Modal
          title="Scan QR Pengembalian Alat"
          onClose={()=>setScanModal(false)}
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-center">
            {/* Viewfinder simulation */}
            <div className="w-full aspect-square max-w-[280px] mx-auto rounded-3xl bg-plum-950 p-6 flex flex-col items-center justify-between relative overflow-hidden shadow-inner">
              <div className="w-full flex justify-between items-center text-[10px] text-white/60 font-mono">
                <span>LABEQUIP SCANNER</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/>
              </div>

              <div className="w-44 h-44 border-2 border-emerald-400/80 rounded-2xl grid place-items-center relative">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white"/>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white"/>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white"/>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white"/>
                <div className="w-full h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-pulse"/>
              </div>

              <p className="text-xs text-white/80 font-medium">
                Arahkan barcode atau tiket QR mahasiswa ke layar
              </p>
            </div>

            <p className="text-xs text-plum-600 font-medium">
              Simulasi cepat: pilih transaksi pengembalian di bawah untuk menguji verifikasi QR otomatis.
            </p>

            <div className="space-y-2 text-left max-h-48 overflow-y-auto pt-1">
              {(s.returns||[]).filter(r=>r.st!=='Selesai').slice(0,3).map(item=>(
                <button
                  key={item.id}
                  onClick={()=>handleQuickScanSimulate(item)}
                  className="w-full p-3 rounded-xl bg-panel border border-line/70 hover:border-plum-400 flex items-center justify-between text-xs transition cursor-pointer"
                >
                  <div>
                    <p className="font-extrabold text-plum-900">{item.tool}</p>
                    <p className="text-[11px] text-plum-500 font-mono">{item.id} • {item.who}</p>
                  </div>
                  <Badge t="warn">Simulasi Scan</Badge>
                </button>
              ))}
            </div>

            <Btn v="ghost" className="w-full" onClick={()=>setScanModal(false)}>
              Tutup Scanner
            </Btn>
          </div>
        </Modal>
      )}
    </>
  )
}
