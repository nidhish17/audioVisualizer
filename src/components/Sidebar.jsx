import {IoCloseOutline} from "react-icons/io5";

function Sidebar({isSidebarOpen, setSidebarState, children}) {

    return (
        <aside className={`absolute top-0 left-0 w-100 h-screen backdrop-blur-md bg-white/20 z-10 ${isSidebarOpen && "shadow-xl/40 shadow-neutral-500"} transition-all duration-200 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <section className="flex flex-col p-4 items-center gap-y-3">
                <button onClick={() => setSidebarState((prevState) => !prevState)} className="self-end rounded bg-gray-500/40 ring cursor-pointer hover:bg-gray-600/40
                duration-200 transition-colors">
                    <IoCloseOutline size={36} />
                </button>

                {children}

            </section>
        </aside>
    );
}

export default Sidebar;

/*
    - has AudioConfiguration component which has the analyzer and also handles the uploading of audio

    sidebar as the name says! it has a close button upon clicking the sidebar will scroll away or get hidden
    using the translate-x-0 and -translate-x-full to hide it!

    it also has other details like AudioConfiguration ie selecting audio...
*/
