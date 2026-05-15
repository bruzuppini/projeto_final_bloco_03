import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

function Footer() {

  let data = new Date().getFullYear();

  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white mt-10">
      <div className="container mx-auto flex flex-col items-center py-6 gap-3">
        
        <p className="text-xl font-bold tracking-wide">
          Farmácia | Copyright: {data}
        </p>

        <p className="text-sm text-blue-100 opacity-90">
          Acompanhe nossas redes sociais
        </p>

        <div className="flex gap-6 mt-2">
          <a href="https://www.linkedin.com/in/brunazuppini/" target="_blank" className="hover:scale-110 transition">
            <LinkedinLogoIcon size={34} weight="bold" />
          </a>

          <a href="https://www.instagram.com/bruzuppini/" target="_blank" className="hover:scale-110 transition">
            <InstagramLogoIcon size={34} weight="bold" />
          </a>

          <a href="https://www.facebook.com/brunazuppini" target="_blank" className="hover:scale-110 transition">
            <FacebookLogoIcon size={34} weight="bold" />
          </a>
        </div>

      </div>
    </div>
  )
}

export default Footer;