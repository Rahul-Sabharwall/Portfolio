import gengreen from '../assets/gangreen.jpeg';
function Background() {
  return (
    <>
    <div className='fixed top-0 left-0 w-screen h-screen -z-10'>
      <img  src={gengreen} alt="gengreen img" className="w-screen h-screen object-cover" />
    </div>
    </>
  );
}

export default Background;
