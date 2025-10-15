function Footer() {
    return (
        <footer className="flex flex-col justify-center items-center bg-gray-700 py-8 text-white">
            <div className="mx-auto w-full max-w-7xl px-4 flex flex-row justify-between items-center">
                <div>
                    <h2 className="font-bold text-2xl">merorin_</h2>
                    <p className="text-sm">&copy; 2025 merorin</p>
                </div>
                <div className=" flex items-center flex-row gap-4 text-xl">
                    <a href="https://github.com/merorin-2929"><i class="ri-github-line"></i></a>
                    <a href="mailto:merorin.2929@gmail.com"><i class="ri-mail-line"></i></a>
                </div>
            </div>
        </footer>
    )
}

export default Footer