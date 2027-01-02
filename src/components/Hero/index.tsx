import { Clock, Store, ArrowRight } from "lucide-react";
import BackgroundHero from "../../assets/background-hero.svg";

function Hero() {
  return (
    <div className="flex justify-between">
      <div className="md:w-160 flex flex-col gap-8 item text-center md:text-start items-center  md:items-start">
        <p className="text-heading-hg">
          Venda seus produtos como afiliado em um único lugar
        </p>
        <div className="flex flex-col gap-2 text-body-md">
          <div className="flex gap-3 items-center">
            <Clock className="text-cyan-100" size={20} />
            <p>Crie um site em menor de 5 minutos</p>
          </div>
          <div className="flex gap-3 items-center">
            <Store className="text-cyan-100" size={20} />
            <p>Acompanhe e otimize seu negócio online</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 mt-6">
          <button
            className="flex w-fit
             gap-2 font-body text-action-md text-white bg-blue-300 h-11 items-center px-5 rounded-full"
          >
            Criar loja gratis
            <ArrowRight size={24} />
          </button>
          <p className="text-gray-300 text-body-xs">
            Não precisa de cartão de crédito
          </p>
        </div>
      </div>
      <div className="shrink-0 hidden md:block -mr-50 -mt-20">
        <img src={BackgroundHero} className="w-117.75 h-auto" />
      </div>
    </div>
  );
}

export default Hero;
