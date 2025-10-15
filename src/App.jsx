import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <section className="min-h-screen flex">
        <div className="pt-[72px] mx-auto w-full max-w-7xl px-4 flex flex-col justify-center items-center">
          <div className="px-6 py-3 rounded-full flex flex-row items-center border border-gray-300 gap-4">
            <div className="w-3 h-3 bg-green-500 rounded-full relative">
              <div className="w-3 h-3 bg-green-500 rounded-full absolute animate-ping duration-1000"></div>
            </div>
            <p>from INAKA</p>
          </div>
          <h1 className="text-7xl font-black mt-3">merorin<span className="text-blue-500">_</span></h1>
        </div>
      </section>
      <section className="py-16 flex bg-blue-500 text-white" id="about">
        <div className="mx-auto w-full max-w-7xl px-4 flex flex-col">
          <div className="flex flex-row items-center">
            <div className="w-10 h-[2px] rounded-full bg-white" />
            <div className="mx-10">
              <h2 className="font-bold text-3xl">About</h2>
              <p className="text-sm">私 について</p>
            </div>
            <div className="w-full h-[2px] rounded-full bg-white" />
          </div>
          <div className="mt-6 w-full grid grid-cols-3 gap-6 *:h-fit">
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-gray-100 rounded-xl aspect-[21/9]">
              <h2 className="font-medium">名前</h2>
              <p className="font-bold text-2xl">めろりん</p>
            </div>
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-gray-100 rounded-xl aspect-[21/9]">
              <h2 className="font-medium">年齢</h2>
              <p className="font-bold text-2xl">17歳 <span className="text-lg font-normal align-middle">(2008/01/16)</span></p>
            </div>
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-gray-100 rounded-xl aspect-[21/9]">
              <h2 className="font-medium">在住</h2>
              <p className="font-bold text-2xl">日本 東北地方</p>
            </div>
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-gray-100 rounded-xl aspect-[21/9]">
              <h2 className="font-medium">書ける言語</h2>
              <p className="font-bold text-2xl">Python</p>
            </div>
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-gray-100 rounded-xl aspect-[21/9]">
              <h2 className="font-medium">使える</h2>
              <p className="font-bold text-2xl">Linux, Docker, Cloudflare</p>
            </div>
            <div className="p-4 gap-2 flex flex-col justify-center items-center text-center border border-dashed border-gray-100 rounded-xl aspect-[21/9]">
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 flex bg-white text-blue-500">
        <div className="mx-auto w-full max-w-7xl px-4 flex flex-col">
          <div className="flex flex-row items-center">
            <div className="w-10 h-[2px] rounded-full bg-blue-500" />
            <div className="mx-10">
              <h2 className="font-bold text-3xl">Works?</h2>
              <p className="text-sm">成果物</p>
            </div>
            <div className="w-full h-[2px] rounded-full bg-blue-500" />
          </div>
          <div className="mt-6 w-full grid grid-cols-3 gap-6 *:rounded-xl">
            <a href="https://github.com/merorin-2929/ytdl-dot" target="_blank" className="flex flex-col border border-gray-400 cursor-pointer group overflow-hidden">
              <div className="flex justify-center items-center aspect-video overflow-hidden border-b border-gray-400 relative">
                <img src="flet_Ib0ZCvrA8d.png" className="cover group-hover:scale-110 duration-300" />
                <div className="absolute bg-transparent opacity-0 backdrop-blur-none w-full h-full flex justify-center items-center group-hover:bg-white/30 group-hover:opacity-100 group-hover:backdrop-blur-sm duration-[0.4s]">
                  <p className="font-bold text-black">GitHubを見る</p>
                </div>
              </div>
              <div className="p-4 gap-2 flex flex-col justify-start items-start text-left">
                <h3 className="text-black font-bold text-xl">ytdl-.(dot)</h3>
                <p className="text-sm text-gray-600">シンプルなyt-dlpのGUIアプリ</p>
              </div>
            </a>
            <div className="flex flex-col border border-dashed border-gray-400 cursor-pointer group overflow-hidden">
              <div className="p-4 gap-2 h-full flex flex-col justify-center items-center">
                <h3 className="text-black font-bold text-xl">これ以上ありません…</h3>
                <p className="text-sm text-gray-600">これから増えていくはずです!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default App;