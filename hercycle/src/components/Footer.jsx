import React from 'react';
import { Heart, Instagram, Twitter, Facebook, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-custom-dark text-white pt-16 pb-8 border-t-4 border-custom-purple">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <Heart className="text-custom-pink fill-current" />

                            <span className="text-2xl font-logo text-white">HerCycle</span>
                        </Link>
                        <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
                            Empowering girls through education, tracking tools, and community support.
                            Together we break the stigma and end period poverty.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-custom-pink transition text-white">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-custom-purple transition text-white">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition text-white">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Explore</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link to="/" className="hover:text-custom-pink transition flex items-center gap-2"><ExternalLink size={14} /> Home</Link></li>
                            <li><Link to="/fundraiser" className="hover:text-custom-pink transition flex items-center gap-2"><ExternalLink size={14} /> Fundraisers</Link></li>
                            <li><Link to="#" className="hover:text-custom-pink transition flex items-center gap-2"><ExternalLink size={14} /> Educational Videos</Link></li>
                            <li><Link to="#" className="hover:text-custom-pink transition flex items-center gap-2"><ExternalLink size={14} /> Community Forum</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white">Contact</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <Mail size={18} className="mt-1 text-custom-purple" />
                                <span>support@hercycle.org</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Heart size={18} className="mt-1 text-custom-purple" />
                                <span>Partner with us</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>© 2024 HerCycle. Built for change.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;