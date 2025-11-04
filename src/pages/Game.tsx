import { useState, useEffect, useRef } from "react";
import songStore from "../Data/Songstore";

type Song = {
  id: number;
  l1: string;
  l2: string;
};

export default function Game() {
  const songs :Song[]  = songStore ;
  const [guess, setGuess] = useState<String>("");
  const [result, setResult] = useState<boolean | undefined>(undefined);
  const [currSong, setCurrSong] = useState<Song | null>(null);
  const ref= useRef<HTMLElement>(null);

  useEffect(() => {
    generateSong();
    setGuess("")
  }, []);

  function generateSong() {
    const songId = Math.floor(Math.random() * songs.length);
    const songdata = songs.find(({id}) => id === songId) || null;
    setCurrSong(songdata);
    setGuess("");
    setResult(undefined);
    if(ref.current) {
      ref.current?.focus();
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    // setGuess(ref.current);
    console.log("Guess submitted:", guess);
    console.log(currSong?.l2);

    if (currSong && guess === currSong.l2) {
      setResult(true);
     
    } else {
      setResult(false);
    }
     setGuess("");
  };


  return (
    <div className="text-black p-4">
      <h1 className="text-2xl font-bold mb-4">Write line</h1>
        
      {currSong ? (
        <p className="mb-2">Song's first line: {currSong.l1}</p>
      ) : (
        <p>Loading song...</p>
      )}

      <button
        onClick={generateSong}
        className="bg-blue-600 text-white px-3 py-1 rounded mb-4"
      >
        Different song
      </button>
   
      <form>
       <InputBox ref={ref}/>

         <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Submit
        </button>
      </form>

      {result !== undefined && <Message res={result} song={currSong} />}

      {result !== undefined && (
        <button
          onClick={() => {
            setResult(undefined);
            setGuess("");
          }}
          className="bg-gray-600 text-white px-3 py-1 rounded mt-4"
        >
          Try again
        </button>
      )}
  
    </div>
  );
}

function InputBox({ref}){
 
  return(
        <input
          type="text"
          placeholder="write the next line"
          className="border p-2 mr-2"
          ref={ref}
        />
  );
}

function Message({ res, song }: { res: boolean; song: Song | null }) {
  if (res === true) {
    return (
      <>
        <p className="text-green-600">You are correct!</p>
        <p>Here is the full song line:</p>
        <p>{song ? `${song.l1} ${song.l2}` : "No song available"}</p>
      </>
    );
  } else {
    return (
      <>
        <p className="text-red-600">You are wrong!</p>
        <p>The correct line is:</p>
        <p>{song ? song.l2 : "No song available"}</p>
      </>
    );
  }
}