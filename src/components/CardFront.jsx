import cardFrontImage from "../assets/bg-card-front.png";

function CardFront() {
    return(
        <div>
<div
        className="w-85 h-45 rounded-lg text-white p-4 flex flex-col justify-between shadow-lg bg-cover bg-center"
        style={{ backgroundImage: `url(${cardFrontImage})` }}
      >
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-white border border-white inline-block ml-4 "></span>
          <span className="w-4 h-4 rounded-full border border-white inline-block "></span>
        </div>
        <div className="text-2xl font-space ">0000 0000 0000 0000</div>
        <div className="font-space flex justify-between text-sm">
          <span className="font-space">JANE APPLESEED</span>
          <span className="font-space">00/00</span>
        </div>
      </div>
      </div>
      
    );
}
export default CardFront;