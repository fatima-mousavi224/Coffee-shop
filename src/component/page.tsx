import ContainerCard from "./containerCard";
export default function Page() {
  return (
    <div className="bg-[#111315] bg-cover min-h-screen w-screen relative size-fit -z-10">
      <div
        className="bg-cover bg-top bg-no-repeat w-full h-85"
        style={{ backgroundImage: "url('public/bg-cafe-lg.jpg')" }}
      ></div>
      <ContainerCard /> 
    </div>
  );
}
