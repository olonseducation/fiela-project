import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-2 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-4 border-amber-800 bg-[#faf6f1] shadow-2xl overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fiela-privacy-title"
          >
            <div className="shrink-0 bg-amber-800 px-4 py-3 text-center text-amber-50 sm:px-6 sm:py-4">
              <h2
                id="fiela-privacy-title"
                className="font-[Coiny] text-xl tracking-wide sm:text-2xl"
              >
                Kebijakan Privasi
              </h2>
              <p className="mt-0.5 font-serif text-xs italic text-amber-200 sm:text-sm">
                Privacy Policy
              </p>
            </div>

            <div className="min-h-0 space-y-6 overflow-y-auto overscroll-contain px-4 py-5 font-[Nunito] text-sm leading-6 text-amber-950 touch-pan-y sm:space-y-8 sm:px-6 sm:py-6 sm:text-base sm:leading-7">
              <section
                aria-labelledby="fiela-privacy-id-heading"
                className="space-y-3 sm:space-y-4"
              >
                <div className="border-b-2 border-amber-200 pb-2">
                  <h3
                    id="fiela-privacy-id-heading"
                    className="font-[Coiny] text-lg leading-tight text-amber-900 sm:text-xl"
                  >
                    Bahasa Indonesia
                  </h3>
                  <p className="mt-1 text-xs font-bold tracking-wide text-amber-700/80">
                    Diperbarui: 30 Desember 2026
                  </p>
                </div>
                <p>
                  Kebijakan ini menjelaskan informasi yang diproses saat FIELA
                  digunakan. FIELA adalah media pembelajaran bahasa Inggris
                  berbasis web yang dikembangkan oleh OLONS Education. Saat ini,
                  FIELA tidak menyediakan pendaftaran akun siswa atau verifikasi
                  identitas orang tua, wali, maupun pendamping.
                </p>

                <h4 className="pt-1 font-bold">1. Informasi yang diproses</h4>
                <p>
                  Untuk sesi siswa, FIELA memproses nama tampilan yang
                  dimasukkan pengguna, progres belajar seperti skor kuis dan
                  pelafalan serta pulau yang diselesaikan, UID anonim Firebase,
                  dan waktu aktivitas terakhir. Nama tampilan tidak harus berupa
                  nama lengkap.
                </p>
                <p>
                  Guru, pendamping, atau wali murid yang telah disetujui
                  pengelola masuk menggunakan alamat email. Kata sandi diproses
                  oleh Firebase Authentication dan tidak disimpan sebagai data
                  profil oleh FIELA.
                </p>
                <p>
                  Latihan pelafalan meminta izin mikrofon dan memakai pengenalan
                  ujaran yang tersedia melalui peramban. Layanan dan cara
                  pemrosesan suara dapat berbeda menurut peramban. FIELA
                  menyimpan skor pelafalan sebagai progres belajar, tetapi tidak
                  mengirim rekaman suara ke Cloud Firestore.
                </p>

                <h4 className="pt-1 font-bold">2. Penggunaan informasi</h4>
                <p>
                  Nama tampilan dan progres digunakan untuk menampilkan
                  perjalanan belajar, menyimpan hasil agar dapat dilanjutkan,
                  menghitung skor dan penghargaan, serta menentukan pulau yang
                  dapat dibuka. Informasi UID juga digunakan untuk mengaitkan
                  progres dengan sesi yang menyimpannya. Data akses guru
                  digunakan untuk memeriksa izin akun.
                </p>

                <h4 className="pt-1 font-bold">3. Penyimpanan dan akses</h4>
                <p>
                  Nama dan progres belajar disimpan di penyimpanan lokal
                  peramban serta Cloud Firestore melalui layanan Firebase milik
                  Google. Progres di Firestore dibatasi berdasarkan UID sesi
                  pemiliknya. Catatan akses guru hanya dapat diperiksa oleh akun
                  terkait dan dikelola oleh pengelola FIELA.
                </p>
                <p>
                  Data di peramban tetap tersimpan sampai data situs dihapus
                  dari peramban tersebut. Data progres di Firestore tidak
                  memiliki penghapusan otomatis; pengelola dapat menghapusnya
                  secara manual. Untuk meminta koreksi atau penghapusan progres,
                  hubungi pengelola melalui menu Kontak Pengembang.
                </p>

                <h4 className="pt-1 font-bold">4. Layanan pihak lain</h4>
                <p>
                  FIELA menggunakan Firebase Authentication dan Cloud Firestore
                  untuk masuk akun serta menyimpan progres. Latihan pelafalan
                  menggunakan layanan pengenalan ujaran yang disediakan peramban
                  atau penyedianya. Layanan tersebut memproses informasi sesuai
                  kebijakan masing-masing.
                </p>
                <p>
                  FIELA tidak menjual progres belajar atau menggunakannya untuk
                  iklan.
                </p>

                <h4 className="pt-1 font-bold">5. Pertanyaan dan permintaan</h4>
                <p>
                  Untuk pertanyaan atau permintaan terkait informasi dan progres
                  belajar, hubungi pengelola melalui menu Kontak Pengembang di
                  FIELA.
                </p>
              </section>

              <div className="h-px w-full bg-amber-200" aria-hidden="true" />

              <section
                aria-labelledby="fiela-privacy-en-heading"
                className="space-y-3 text-amber-900/90 sm:space-y-4"
              >
                <div className="border-b-2 border-amber-200 pb-2">
                  <h3
                    id="fiela-privacy-en-heading"
                    className="font-[Coiny] text-lg leading-tight text-amber-900 sm:text-xl"
                  >
                    English
                  </h3>
                  <p className="mt-1 text-xs font-bold tracking-wide text-amber-700/80">
                    Updated: December 30, 2026
                  </p>
                </div>
                <p>
                  This policy explains what information is processed when FIELA
                  is used. FIELA is a web-based English-learning application
                  developed by OLONS Education. FIELA currently has no student
                  account registration or process to verify the identity of a
                  parent, guardian, or companion.
                </p>

                <h4 className="pt-1 font-bold">1. Information processed</h4>
                <p>
                  For student sessions, FIELA processes the display name entered
                  by the user, learning progress such as quiz and pronunciation
                  scores and completed islands, an anonymous Firebase UID, and
                  the time of the latest activity. The display name does not
                  have to be a full legal name.
                </p>
                <p>
                  Teachers, companions, or parents approved by the administrator
                  sign in with an email address. Firebase Authentication
                  processes the password; FIELA does not store it as profile
                  data.
                </p>
                <p>
                  Pronunciation practice requests microphone permission and uses
                  the speech recognition available through the browser. The
                  service and its speech processing may vary by browser. FIELA
                  saves pronunciation scores as learning progress but does not
                  send audio recordings to Cloud Firestore.
                </p>

                <h4 className="pt-1 font-bold">2. How information is used</h4>
                <p>
                  The display name and learning progress are used to show the
                  learning journey, save results for later sessions, calculate
                  scores and rewards, and determine which islands can be opened.
                  The UID links progress to the session that saved it. Teacher
                  access information is used to check account authorization.
                </p>

                <h4 className="pt-1 font-bold">3. Storage and access</h4>
                <p>
                  Names and learning progress are stored in the browser’s local
                  storage and in Cloud Firestore through Google Firebase.
                  Firestore progress is restricted by the owner session UID.
                  Teacher access records can only be checked by the related
                  account and are managed by the FIELA administrator.
                </p>
                <p>
                  Information in a browser remains there until that browser’s
                  site data is cleared. Firestore progress has no automatic
                  deletion schedule; the administrator can remove it manually.
                  To request a correction or deletion of progress, contact the
                  administrator through the Developer Contact menu.
                </p>

                <h4 className="pt-1 font-bold">4. Third-party services</h4>
                <p>
                  FIELA uses Firebase Authentication and Cloud Firestore for
                  sign-in and progress storage. Pronunciation practice uses
                  speech recognition provided by the browser or its provider.
                  These services process information under their respective
                  policies.
                </p>
                <p>
                  FIELA does not sell learning progress or use it for
                  advertising.
                </p>

                <h4 className="pt-1 font-bold">5. Questions and requests</h4>
                <p>
                  For questions or requests about information and learning
                  progress, contact the administrator through the Developer
                  Contact menu in FIELA.
                </p>
              </section>
            </div>

            <div className="shrink-0 border-t-2 border-amber-200 bg-amber-100 px-4 py-3 sm:px-6">
              <Button
                onClick={onClose}
                className="mx-auto block min-h-11 rounded-xl bg-amber-700 px-8 font-[Coiny] text-base text-white shadow-md transition-transform hover:bg-amber-800 active:scale-95 sm:text-lg"
              >
                Tutup⁄Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
