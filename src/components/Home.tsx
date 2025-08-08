import foodLogo from "../assets/undraw_breakfast_rgx5.svg";
import { Button } from "./ui/button";

function Home() {
  return (
    <main className="flex justify-center items-center gap-20 px-48 py-8">
      <section className="grid gap-8">
        <h1 className="text-6xl font-bold">
          Let's <span className="text-amber-600">Cook</span> delicious food
        </h1>
        <p className="text-lg text-gray-700">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam
          eveniet provident eum inventore!
        </p>
        <div className="flex items-center gap-6">
          <Button className="bg-amber-600">Register Now</Button>
          <Button className="bg-emerald-600">Watch Video</Button>
        </div>
      </section>

      <img src={foodLogo} alt="food-logo" className="size-[500px]" />
    </main>
  );
}

export default Home;
