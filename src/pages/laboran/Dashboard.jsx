import {useState} from 'react'
import {
  ChevronRight,Boxes,RotateCcw,CheckCircle2,Clock,
  QrCode,ArrowRight,ShieldAlert,AlertTriangle,X
} from 'lucide-react'
import {Card,Btn,Badge,PageHead,Modal} from '../../components/ui.jsx'

export default function Dashboard({store:{s,up,toast},go}){
  const wait=(s.loans||[]).filter(l=>l.st==='Menunggu')
  const ready=(s.loans||[]).filter(l=>l.st==='Siap Ambil')
  const tasks=[...wait.map(l=>({l,kind:'approve'})),...ready.map(l=>({l,kind:'qr'}))]

  const [qrModal,setQrModal]=useState(null)
  const [rejectModal,setRejectModal]=useState(null)
  const [rejectReason,setRejectReason]=useState('')

  const setStatus=(id,st,note)=>{
    up('loans',a=>(a||[]).map(l=>l.id===id?{...l,st,note:note||l.note}:l))
  }

  const handleApprove=(l)=>{
    setStatus(l.id,'Siap Ambil','Disetujui Laboran • Siap diambil di loket')
    if(toast) toast(`Pengajuan ${l.tool} (${l.who}) berhasil disetujui.`, 'ok', 'Disetujui')
  }

  const handleReject=()=>{
    if(!rejectModal) return
    const reason=rejectReason.trim()||'Jadwal pemakaian bentrok dengan praktikum modul reguler.'
    setStatus(rejectModal.id,'Ditolak',`Alasan: ${reason}`)
    if(toast) toast(`Pengajuan ${rejectModal.tool} ditolak.`, 'bad', 'Pengajuan Ditolak')
    setRejectModal(null)
    setRejectReason('')
  }

  const handleConfirmQr=()=>{
    if(!qrModal) return
    setStatus(qrModal.id,'Dipinjam','Tenggat 7 Hari Kerja Sesuai SOP')
    if(toast) toast(`Serah-terima fisik ${qrModal.tool} untuk ${qrModal.who} selesai.`, 'ok', 'Serah-Terima Berhasil')
    setQrModal(null)
  }

  // Stock calculations
  const totalStock=(s.assets||[]).reduce((sum,a)=>sum+(Number(a.stock)||0),0)
  const availableAssets=(s.assets||[]).filter(a=>a.st==='Tersedia'||a.st==='Terbatas').length
  const totalAssets=(s.assets||[]).length
  const stockPercentage=totalAssets>0?Math.round((availableAssets/totalAssets)*100):0

  // Return discipline calculations
  const totalReturns=(s.returns||[]).length
  const onTimeReturns=(s.returns||[]).filter(r=>r.st==='Selesai'&&Number(r.fine)===0).length
  const returnPercentage=totalReturns>0?Math.round((onTimeReturns/totalReturns)*100):100
  const lateReturnsCount=(s.returns||[]).filter(r=>r.st==='Terlambat'||Number(r.fine)>0).length

  return(
    <>
      <PageHead
        title="HALO, KELOMPOK 2 — ASISTEN LABORAN"
        sub="Pusat Manajemen Laboratorium Teknik Elektro & PTI • Monitoring inventaris, verifikasi antrean, dan serah-terima alat real-time"
      />

      <div className="grid xl:grid-cols-[1fr_384px] gap-8">
        {/* Left Column: Tasks needing action */}
        <Card className="p-7 sm:p-8 flex flex-col justify-between bg-white border border-line/70">
          <div>
            <div className="flex flex-wrap justify-between items-start gap-4 border-b border-line/50 pb-5 mb-6">
              <div>
            <h2 className="text-[1.125rem] font-extrabold text-plum-900 tracking-tight leading-[1.35]">Tugas Perlu Tindakan</h2>
                <p className="text-[0.875rem] text-plum-500 font-medium mt-0.5 leading-[1.5]">Selesaikan verifikasi pengajuan agar praktikum mahasiswa berjalan lancar.</p>
              </div>
              <span className="flex items-center gap-2 bg-panel border border-line/60 rounded-full px-4 py-1.5 text-xs font-bold text-plum-800">
                <span className={`w-2 h-2 rounded-full ${tasks.length>0?'bg-amber-500':'bg-emerald-500'}`}/>
                {tasks.length} Tugas Menunggu
              </span>
            </div>

            <div className="space-y-4">
              {tasks.length===0&&(
                <div className="text-center py-14 px-4 bg-canvas rounded-2xl border border-line/60">
                  <CheckCircle2 size={36} className="mx-auto text-emerald-600 mb-2.5"/>
                  <p className="font-extrabold text-plum-900 text-sm">Semua antrean tugas telah selesai!</p>
                  <p className="text-xs text-plum-500 mt-1">Tidak ada pengajuan baru atau serah-terima tertunda saat ini.</p>
                </div>
              )}

              {tasks.map(({l,kind})=>{
                const isApprove=kind==='approve'
                return(
                  <div
                    key={l.id}
                    className="bg-canvas border border-line/70 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 transition-all hover:border-plum-400/50 shadow-soft"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge t={isApprove?'warn':'ok'}>
                          {isApprove?'Pengajuan Baru':'Siap Serah-Terima'}
                        </Badge>
                        <span className="text-[11px] font-mono text-plum-500 font-semibold">
                          #PINJAM-{String(l.id).slice(-4)}
                        </span>
                      </div>
                      <p className="font-bold text-base text-plum-900 leading-snug truncate">
                        {l.tool}
                      </p>
                      <p className="text-xs text-plum-700 font-medium mt-1">
                        Pemohon: <b className="text-plum-900">{l.who}</b> • Jumlah: <b className="text-plum-900">{l.qty} Unit</b>
                      </p>
                      <p className="text-[11px] text-plum-500 mt-1">
                        Diajukan: {l.date} • Keperluan: {l.purpose||'Praktikum Modul'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isApprove?(
                        <>
                          <Btn v="ok" onClick={()=>handleApprove(l)}>
                            Setujui
                          </Btn>
                          <Btn v="bad" onClick={()=>setRejectModal(l)}>
                            Tolak
                          </Btn>
                        </>
                      ):(
                        <Btn v="dark" onClick={()=>setQrModal(l)}>
                          <QrCode size={14}/> Serah-Terima QR
                        </Btn>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-line/50 flex items-center justify-between">
            <button
              onClick={()=>go('peminjaman')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-plum-700 hover:text-plum-950 transition cursor-pointer"
            >
              Lihat semua antrean peminjaman <ChevronRight size={14}/>
            </button>
            <span className="text-xs text-plum-400 font-medium">Sinkronisasi otomatis</span>
          </div>
        </Card>

        {/* Right Column: Key Metrics & Status */}
        <div className="space-y-6">
          {/* Card 1: Ketersediaan Stok */}
          <Card className="p-7 bg-white border border-line/70 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-extrabold text-sm text-plum-900">Ketersediaan Stok Alat</h3>
              <span className="grid place-items-center w-8 h-8 rounded-full bg-panel text-plum-700 border border-line/40">
                <Boxes size={16}/>
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-black text-plum-900 tracking-tight">{stockPercentage}%</span>
              <Badge t="ok">Stok Terjaga</Badge>
            </div>
            <div className="h-2.5 rounded-full bg-panel mt-4 p-0.5 border border-line/40 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{width:`${stockPercentage}%`}}
              />
            </div>
            <p className="text-xs font-medium text-plum-600 mt-3 leading-relaxed">
              {availableAssets} dari {totalAssets} tipe inventaris siap dipinjam ({totalStock} unit fisik).
            </p>
          </Card>

          {/* Card 2: Tingkat Pengembalian Tepat Waktu */}
          <Card className="p-7 bg-white border border-line/70 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-extrabold text-sm text-plum-900">Kedisiplinan Pengembalian</h3>
              <span className="grid place-items-center w-8 h-8 rounded-full bg-panel text-plum-700 border border-line/40">
                <RotateCcw size={16}/>
              </span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-black text-plum-900 tracking-tight">{returnPercentage}%</span>
              <Badge t={lateReturnsCount>0?'warn':'ok'}>
                {lateReturnsCount>0?`${lateReturnsCount} Terlambat`:'100% Tepat Waktu'}
              </Badge>
            </div>
            <p className="text-xs font-semibold text-plum-700 mt-3">
              {onTimeReturns} Transaksi tepat waktu • {lateReturnsCount} Kena Denda
            </p>
            <p className="text-xs font-medium text-plum-500 mt-1 leading-relaxed">
              Tingkat kepatuhan pengembalian mahasiswa sesuai batas jam loket 16.00 WIB.
            </p>
            <div className="mt-4 pt-4 border-t border-line/50">
              <button
                onClick={()=>go('pengembalian')}
                className="flex items-center gap-1.5 text-xs font-bold text-plum-700 hover:text-plum-950 transition cursor-pointer"
              >
                Buka Log Pengembalian Lengkap <ChevronRight size={14}/>
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* MODAL SERAH-TERIMA QR DI LOKET */}
      {qrModal&&(
        <Modal
          title="Verifikasi Serah-Terima QR Fisik"
          onClose={()=>setQrModal(null)}
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-center">
            <div className="p-5 rounded-2xl bg-white border-2 border-dashed border-plum-300">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-line/50 text-left text-xs">
                <div>
                  <p className="font-extrabold text-plum-900">{qrModal.tool}</p>
                  <p className="font-mono text-plum-500 text-[11px]">Kode Aset: {qrModal.code}</p>
                </div>
                <Badge t="ok">VALID SCAN</Badge>
              </div>

              {/* QR Scanner Visual Simulation */}
              <div className="w-44 h-44 mx-auto bg-canvas rounded-2xl border-2 border-plum-600/30 p-2.5 grid place-items-center relative overflow-hidden">
                <svg viewBox="0 0 160 160" className="w-full h-full text-plum-900">
                  <rect width="160" height="160" fill="white" rx="6"/>
                  <rect x="12" y="12" width="40" height="40" fill="#2d2232" rx="4"/>
                  <rect x="20" y="20" width="24" height="24" fill="white"/>
                  <rect x="26" y="26" width="12" height="12" fill="#2d2232"/>
                  <rect x="108" y="12" width="40" height="40" fill="#2d2232" rx="4"/>
                  <rect x="116" y="20" width="24" height="24" fill="white"/>
                  <rect x="122" y="26" width="12" height="12" fill="#2d2232"/>
                  <rect x="12" y="108" width="40" height="40" fill="#2d2232" rx="4"/>
                  <rect x="20" y="116" width="24" height="24" fill="white"/>
                  <rect x="26" y="122" width="12" height="12" fill="#2d2232"/>
                  <rect x="64" y="24" width="8" height="20" fill="#2d2232"/>
                  <rect x="80" y="16" width="16" height="8" fill="#2d2232"/>
                  <rect x="72" y="60" width="16" height="16" fill="#2d2232"/>
                  <rect x="24" y="64" width="16" height="8" fill="#2d2232"/>
                  <rect x="112" y="64" width="24" height="8" fill="#2d2232"/>
                  <rect x="60" y="96" width="28" height="8" fill="#2d2232"/>
                  <rect x="100" y="96" width="12" height="20" fill="#2d2232"/>
                  <rect x="124" y="116" width="16" height="16" fill="#2d2232"/>
                  <rect x="68" y="124" width="20" height="12" fill="#2d2232"/>
                </svg>
                {/* Horizontal scanner beam simulation */}
                <div className="absolute inset-x-0 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981] top-1/2 -translate-y-1/2" />
              </div>

              <div className="mt-3 text-xs text-left space-y-1 text-plum-700 pt-2 border-t border-line/40">
                <p>Peminjam: <b className="text-plum-900">{qrModal.who}</b> ({qrModal.meta})</p>
                <p>Jumlah Fisik: <b className="text-plum-900">{qrModal.qty} Unit</b></p>
                <p>Tenggat Pengembalian: <b className="text-plum-900">{qrModal.dueDate||'7 Hari SOP'}</b></p>
              </div>
            </div>

            <p className="text-xs text-plum-600 leading-relaxed">
              Pastikan kelengkapan aksesori dan probe alat telah dicek bersama mahasiswa sebelum konfirmasi serah-terima.
            </p>

            <div className="flex gap-3 pt-2">
              <Btn v="ghost" className="flex-1" onClick={()=>setQrModal(null)}>
                Batal
              </Btn>
              <Btn className="flex-1" onClick={handleConfirmQr}>
                Konfirmasi Serah-Terima
              </Btn>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL TOLAK PENGAJUAN */}
      {rejectModal&&(
        <Modal
          title="Tolak Pengajuan Peminjaman"
          onClose={()=>setRejectModal(null)}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <p className="text-xs text-plum-600">
              Sampaikan alasan penolakan secara jelas agar mahasiswa dapat memilih waktu atau peralatan lain.
            </p>
            <div className="p-3 bg-panel rounded-xl border border-line/60 text-xs">
              <p className="font-bold text-plum-900">{rejectModal.tool} ({rejectModal.qty} Unit)</p>
              <p className="text-plum-500 mt-0.5">Pemohon: {rejectModal.who}</p>
            </div>
            <label className="block text-xs font-bold text-plum-700">
              Alasan Penolakan <span className="text-rose-500">*</span>
              <textarea
                rows="3"
                value={rejectReason}
                onChange={e=>setRejectReason(e.target.value)}
                placeholder="Contoh: Alat sedang dijadwalkan untuk praktikum modul reguler semester 5..."
                className="mt-1 w-full rounded-xl border border-line bg-white p-3 text-sm font-medium outline-none text-plum-900 focus:border-plum-600 transition placeholder:text-plum-400"
              />
            </label>
            <div className="flex gap-3 pt-2">
              <Btn v="ghost" className="flex-1" onClick={()=>setRejectModal(null)}>
                Batal
              </Btn>
              <Btn v="bad" className="flex-1" onClick={handleReject}>
                Tolak Pengajuan
              </Btn>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
