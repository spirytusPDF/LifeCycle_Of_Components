import First from "./components/class/first";
import ChatSimulator from "./components/class/chatSimulator";
import Timer from "./components/class/funcs/timer";
import ColorChange from "./components/class/funcs/colorChange";
export default function App()
{
  return(
  <div>
    <First />
    <ChatSimulator></ChatSimulator>
    <Timer></Timer>
    <ColorChange></ColorChange>
  </div>
  );
}