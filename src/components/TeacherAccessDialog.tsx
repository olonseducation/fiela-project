import { useEffect, useState, type FormEvent } from "react";
import {
  BookOpen,
  Eye,
  EyeOff,
  Gamepad2,
  KeyRound,
  LogIn,
  LogOut,
  Map,
  UserRoundCheck,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface TeacherAccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  showTranslation: boolean;
  isTeacher: boolean;
  teacherEmail: string | null;
  error: string | null;
  loading: boolean;
  onSignIn: (email: string, password: string) => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function TeacherAccessDialog({
  open,
  onOpenChange,
  showTranslation,
  isTeacher,
  teacherEmail,
  error,
  loading,
  onSignIn,
  onSignOut,
}: TeacherAccessDialogProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSignIn, setShowSignIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!open || !showSignIn) return;

    const dialog = document.getElementById("teacher-access-dialog");
    const viewport = window.visualViewport;
    if (!dialog || !viewport) return;

    const updateDialogPosition = () => {
      dialog.style.top = `${viewport.offsetTop + viewport.height / 2}px`;
      dialog.style.maxHeight = `${Math.max(160, viewport.height - 24)}px`;
    };

    updateDialogPosition();
    viewport.addEventListener("resize", updateDialogPosition);
    viewport.addEventListener("scroll", updateDialogPosition);

    return () => {
      viewport.removeEventListener("resize", updateDialogPosition);
      viewport.removeEventListener("scroll", updateDialogPosition);
      dialog.style.removeProperty("top");
      dialog.style.removeProperty("max-height");
    };
  }, [open, showSignIn]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setPassword("");
      setShowSignIn(false);
      setShowPassword(false);
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSignIn(email.trim(), password);
    setPassword("");
  };

  const copy = showTranslation
    ? {
        title: "Akses Guru⁄Pendamping",
        approvedDescription:
          "Akun yang disetujui dapat melihat pratinjau materi belajar FIELA.",
        signInDescription:
          "Masuk dengan akun yang diberikan oleh pengelola FIELA.",
        introDescription:
          "Akses pratinjau membantu guru dan pendamping menyiapkan pembelajaran dengan FIELA.",
        perksHeading: "Dengan akses yang disetujui, Anda dapat:",
        islands: "Membuka semua pulau ekspedisi, termasuk pulau yang terkunci.",
        pages: "Langsung membuka gambaran pulau, cerita, atau kosakata target.",
        quiz: "Melihat kuis tantangan dan materinya.",
        noSave:
          "Pratinjau guru tidak menyimpan skor atau progres belajar siswa.",
        requestAccess: "Minta akses",
        signInAction: "Masuk dengan akses",
        back: "❮ Kembali ke informasi akses",
        email: "Email",
        password: "Kata sandi",
        showPassword: "Tampilkan kata sandi",
        hidePassword: "Sembunyikan kata sandi",
        checking: "Memeriksa akses…",
        signIn: "Masuk",
        signOut: "Keluar",
        requestMessage:
          "Halo, saya ingin meminta akses Guru/Pendamping FIELA.\n\nNama:\n\nPeran (Guru/Pendamping/Wali murid):\n\nEmail untuk akun FIELA:",
      }
    : {
        title: "Teacher⁄Companion Access",
        approvedDescription:
          "Your approved account can preview FIELA learning materials.",
        signInDescription:
          "Sign in with the account provided by the FIELA administrator.",
        introDescription:
          "A preview account helps teachers and companions prepare lessons with FIELA.",
        perksHeading: "With approved access, you can:",
        islands: "Open every expedition island, including locked islands.",
        pages:
          "Jump directly to an island overview, story, or target vocabulary.",
        quiz: "Preview the challenge quiz and its materials.",
        noSave:
          "Teacher previews do not save student scores or learning progress.",
        requestAccess: "Request access",
        signInAction: "Sign in with access",
        back: "❮ Back to access information",
        email: "Email",
        password: "Password",
        showPassword: "Show password",
        hidePassword: "Hide password",
        checking: "Checking access…",
        signIn: "Sign in",
        signOut: "Sign out",
        requestMessage:
          "Halo, saya ingin meminta akses Guru/Pendamping FIELA.\n\nNama:\n\nPeran (Guru/Pendamping/Wali murid):\n\nEmail untuk akun FIELA:",
      };

  const accessRequestUrl = `https://wa.me/6282239895909?text=${encodeURIComponent(copy.requestMessage)}`;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        id="teacher-access-dialog"
        className="fiela-dialog-pop grid-cols-1 min-w-0 max-w-md max-h-[calc(100dvh-1.5rem)] overflow-x-hidden overflow-y-auto bg-[#faf6f1] border-2 border-amber-900/40 rounded-2xl overscroll-contain break-words"
      >
        <DialogHeader>
          <DialogTitle className="flex min-w-0 flex-wrap items-center gap-2 break-words pr-9 text-xl text-amber-900 font-[Coiny] sm:text-2xl">
            {isTeacher ? (
              <UserRoundCheck className="h-6 w-6 shrink-0 text-emerald-700" />
            ) : (
              <KeyRound className="h-6 w-6 shrink-0 text-amber-700" />
            )}
            <span className="min-w-0 flex-1 whitespace-normal break-words leading-tight">
              {copy.title}
            </span>
          </DialogTitle>
          <DialogDescription className="font-[Nunito] font-medium mt-2 text-amber-900/80">
            {isTeacher
              ? copy.approvedDescription
              : showSignIn
                ? copy.signInDescription
                : copy.introDescription}
          </DialogDescription>
        </DialogHeader>

        {isTeacher ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-900 font-[Nunito] font-bold">
              {showTranslation
                ? `Masuk sebagai ${teacherEmail}`
                : `Signed in as ${teacherEmail}`}
            </p>
            <Button
              type="button"
              onClick={onSignOut}
              disabled={loading}
              variant="outline"
              className="w-full border-amber-700/40 text-amber-950 hover:bg-amber-100 rounded-xl"
            >
              <LogOut className="h-4 w-4 mr-2" /> {copy.signOut}
            </Button>
          </div>
        ) : showSignIn ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowSignIn(false)}
              className="px-0 text-amber-800 hover:bg-amber-100"
            >
              {copy.back}
            </Button>
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-amber-950">
                {copy.email}
              </span>
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border-2 border-amber-700/30 bg-white px-4 py-3 text-amber-950 focus:border-amber-700 focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-bold text-amber-950">
                {copy.password}
              </span>
              <span className="relative block">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border-2 border-amber-700/30 bg-white px-4 py-3 pr-12 text-amber-950 focus:border-amber-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword ? copy.hidePassword : copy.showPassword
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-amber-800 hover:text-amber-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </span>
            </label>
            {error && (
              <p role="alert" className="text-sm font-bold text-red-700">
                {error}
              </p>
            )}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-700 to-amber-900 text-[#f4ebe0] font-[Coiny] text-lg py-6 rounded-xl"
            >
              {loading ? copy.checking : copy.signIn}
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 font-[Nunito] text-amber-950">
              <p className="mb-3 font-bold">{copy.perksHeading}</p>
              <ul className="space-y-2 text-sm font-semibold">
                <li className="flex items-start gap-2">
                  <Map className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  {copy.islands}
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  {copy.pages}
                </li>
                <li className="flex items-start gap-2">
                  <Gamepad2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  {copy.quiz}
                </li>
              </ul>
              <p className="mt-3 text-sm font-bold text-emerald-800">
                {copy.noSave}
              </p>
            </div>
            <a
              href={accessRequestUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-emerald-800 bg-emerald-700 px-4 py-3 font-[Coiny] text-lg text-white shadow-sm transition-colors hover:bg-emerald-800"
            >
              <UserRoundCheck className="h-5 w-5" /> {copy.requestAccess}
            </a>
            <Button
              type="button"
              onClick={() => setShowSignIn(true)}
              className="w-full rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 py-6 font-[Coiny] text-lg text-[#f4ebe0]"
            >
              <LogIn className="mr-2 h-5 w-5" /> {copy.signInAction}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
