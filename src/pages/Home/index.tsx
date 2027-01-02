import {
  ArrowRight,
  Home as HomeIcon,
  ShoppingBag,
  Umbrella,
} from "lucide-react";
import Hero from "../../components/Hero";
function Home() {
  return (
    <div className="bg-gray-700 text-gray-100 font-heading px-4 py-8 md:px-50 md:py-20 flex flex-col gap-20">
      <Hero />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
        <div className="flex flex-col gap-3  bg-gray-500 p-12 rounded-xl ">
          <span className="bg-blue-400 font-body text-body-tag text-blue-200 px-3 py-1.5 rounded-sm w-fit">
            SIMPLES
          </span>
          <p className="font-heading text-gray-100 text-heading-lg">
            Crie um catálogo de produtos online em poucos minutos
          </p>
        </div>
        <div className="flex flex-col gap-3  bg-gray-500 p-12 rounded-xl ">
          <span className="bg-blue-400 font-body text-body-tag text-blue-200 px-3 py-1.5 rounded-sm w-fit">
            PRÁTICO
          </span>
          <p className="font-heading text-gray-100 text-heading-lg">
            Venda para seu público através de uma plataforma única
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:col-span-2 gap-10 md:gap-22  bg-gray-500 p-12 rounded-xl w-full min-h-112.5">
          <div className="flex-1 flex flex-col justify-between order-1">
            <div className="flex flex-col gap-3">
              <span className="bg-blue-400 font-body text-body-tag text-blue-200 px-3 py-1.5 rounded-sm w-fit">
                PERSONALIZÁVEL
              </span>
              <p className="font-heading text-gray-100 text-heading-lg">
                Tenha uma loja online personalizada com a cara da sua marca
              </p>
            </div>
            <button className="hidden md:flex w-fit justify-center gap-2 font-body text-action-md text-white bg-blue-300 h-11 items-center px-5 rounded-full mt-6">
              Criar loja gratis
              <ArrowRight size={24} />
            </button>
          </div>
          <div className="flex-1 flex gap-6 items-stretch order-2 md:order-3">
            <div className="flex gap-4.5 flex-col">
              <div className="bg-gray-400 p-5 w-33 rounded-xl flex flex-col gap-7 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="bg-cyan-300 h-8 w-8 items-center flex justify-center rounded-full">
                  <HomeIcon size={20} className="text-cyan-100" />
                </div>
                <div className="w-full flex flex-col gap-1">
                  <div className="h-3 w-10.5 bg-gray-300/15 rounded-full"></div>
                  <div className="h-3  bg-gray-300/15 rounded-full"></div>
                </div>
              </div>

              <div className="bg-gray-400 p-5 w-33 rounded-xl flex flex-col gap-7 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="bg-cyan-300 h-8 w-8 items-center flex justify-center rounded-full">
                  <Umbrella size={20} className="text-cyan-100" />
                </div>
                <div className="w-full flex flex-col gap-1">
                  <div className="h-3 w-10.5 bg-gray-300/15 rounded-full"></div>
                  <div className="h-3  bg-gray-300/15 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="w-full mt-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] rounded-xl h-full md:h-auto">
              <div className="bg-gray-400 rounded-xl flex flex-col items-center h-full overflow-hidden">
                <div className="bg-gray-300/10 w-full flex items-center justify-center h-2/3 ">
                  <div className="bg-cyan-200 h-20 w-20 items-center flex justify-center rounded-full">
                    <ShoppingBag size={30} className="text-gray-100" />
                  </div>
                </div>
                <div className="w-full flex flex-col gap-5 px-5 py-6">
                  <div className="flex gap-1">
                    <div className="h-4 w-4 bg-gray-300/15 rounded-full"></div>
                    <div className="h-4 w-65  bg-gray-300/15 rounded-full"></div>
                  </div>
                  <div className="flex flex-col  gap-1">
                    <div className="h-3 w-36.5 bg-gray-300/15 rounded-full"></div>
                    <div className="h-3 w-21.75 bg-gray-300/15 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="flex md:hidden mt-10 w-full justify-center order-3 gap-2 font-body text-action-md text-white bg-blue-300 h-11 items-center px-5 rounded-full">
            Criar loja gratis
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
