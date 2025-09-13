import React from 'react';
import logo from '../assets/logo.svg';
const Footer = () => {
  return (
    <footer class="mt-auto bg-slate-900 text-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        <div className="text-center lg:text-left">
          <div class="flex items-center gap-2 mb-3 justify-center lg:justify-start">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-200 text-white shadow-soft">
              <img src={logo} alt="" className="h-5 w-5" />
            </span>
            <span class="font-semibold">Code Learning</span>
          </div>
          <p class="text-sm text-slate-400">
            វេទិការៀនកូដជាទំនើបសម្រាប់អ្នកចាប់ផ្តើម និងអ្នកជំនាញ
          </p>
        </div>
        <div className="text-center lg:text-left">
          <p class="font-semibold mb-2">ផ្នែក</p>
          <ul class="space-y-1 text-sm text-slate-400">
            <li>
              <a href="#home" class="hover:text-white">
                ទំព័រដើម
              </a>
            </li>
            <li>
              <a href="#courses" class="hover:text-white">
                វគ្គសិក្សា
              </a>
            </li>
            <li>
              <a href="#about" class="hover:text-white">
                អំពីយើង
              </a>
            </li>
          </ul>
        </div>
        <div className="text-center lg:text-left">
          <p class="font-semibold mb-2">គាំទ្រ</p>
          <ul class="space-y-1 text-sm text-slate-400">
            <li>FAQ</li>
            <li>ការបង់ប្រាក់</li>
            <li>គោលការណ៍សុវត្ថិភាព</li>
          </ul>
        </div>
        <div className="text-center lg:text-left">
          <p class="font-semibold mb-2">Social</p>
          <div class="flex gap-3 text-slate-400 justify-center lg:justify-start">
            <a href="#" class="hover:text-white">
              Facebook
            </a>
            <a href="#" class="hover:text-white">
              YouTube
            </a>
            <a href="#" class="hover:text-white">
              Telegram
            </a>
          </div>
        </div>
      </div>
      <div class="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © <span id="year"></span> Code Learning — Demo
      </div>
    </footer>
  );
};

export default Footer;
