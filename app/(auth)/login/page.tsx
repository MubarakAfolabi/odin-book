export default function LoginPage() {
  return (
    <main className="flex flex-col md:flex-row h-screen">
      <div className="flex-2 md:flex-1 flex flex-col md:justify-center gap-8 bg-primary text-background py-10 px-12">
        <div className="flex items-center gap-2">
          <div className="font-heading font-bold text-2xl bg-background text-primary h-10 w-10 flex items-center justify-center rounded-md">
            O
          </div>
          <h1 className="text-2xl">Odin Book</h1>
        </div>
        <h1 className="text-5xl leading-18">
          Share what you build. Follow who inspires you.
        </h1>

        <div className="flex flex-col gap-2 bg-background text-white p-4 rounded-md -rotate-3">
          <div className="flex items-center gap-2">
            <div className="bg-pink text-background text-sm h-8 w-8 flex items-center justify-center rounded-full">
              AO
            </div>
            <h1>Amara Okafor</h1>
          </div>
          <p className="text-lg">Just deployed my first full-stack app.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between md:justify-center gap-4 py-10 px-12">
        <div>
          <h1 className="text-3xl">Welcome back</h1>
          <p className="text-muted-foreground">Sign in to see your feed.</p>
        </div>
        <button className="bg-foreground text-background text-lg font-semibold p-3 rounded-md cursor-pointer">
          Sign in with GitHub
        </button>
        <p className="text-center text-muted-foreground">or</p>
        <button className="text-primary border border-primary text-lg font-semibold p-3 rounded-md cursor-pointer">
          Continue as Guest
        </button>
      </div>
    </main>
  );
}
