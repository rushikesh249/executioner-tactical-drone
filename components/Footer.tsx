export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12 text-white/60 font-rajdhani">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <span className="font-bold font-space text-white tracking-widest">RAJ INDUSTRIES</span>
                    <p className="text-sm mt-2">© 2024. All rights reserved.</p>
                </div>

                <div className="flex gap-8 text-sm">
                    <a href="#" className="hover:text-white transition">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition">Terms of Service</a>
                    <a href="#" className="hover:text-white transition">Contact Support</a>
                </div>
            </div>
        </footer>
    );
}
