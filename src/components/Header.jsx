function Header() {
    return (
        <header className="h-[72px] fixed top-0 left-0 w-full bg-white/50 backdrop-blur-lg border-b border-gray-400/50">
            <div className="h-full mx-auto w-full max-w-7xl flex justify-between items-center px-4">
                <a href="/" className="text-2xl font-bold">merorin<span className="text-blue-500">_</span></a>
                <nav className="flex flex-row items-center gap-4">
                    <a href="/" className="font-medium">Home</a>
                    <a href="/#about" className="font-medium">About</a>
                    <a href="https://github.com/merorin-2929" target="_blank" className="font-medium">GitHub</a>
                </nav>
            </div>
        </header>
    )
}
export default Header