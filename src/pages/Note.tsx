import { useEffect, useState } from "react";
import axios from "axios";
import { noteBook } from "../Data/NoteBookData";
import { TrashCan } from "@carbon/icons-react";
import { IconButton } from "@carbon/react";

type NoteBook ={
  id:number,
  title:string,
  content:string,
}


export default function Note(){

    const [notes , setNotes]=useState<NoteBook[]>([]);
    
    const url="http://localhost:5142/api/NoteBook";
    
    const fetchNotes= async()=>{
      try {
        const response =await axios.get(url);
        setNotes(response.data);
        console.log("data",response);
        
      } catch (error) {
        setNotes(noteBook)
        console.log(error);
      }
     }
    
    useEffect(()=>{
     fetchNotes();
    },[]);

    const [newNoteData,setNewNoteData]=useState({
            id: 0 , 
            title: "" , 
            content : "",
    });


    function handleAddNote(){
  
        if (newNoteData.title=="" || newNoteData.content==""){
             const d = confirm("You didn't add a title. default title will be added as the title, Are you sure?");
            if(!d){
                return null;
            }
        }

      const noteTitle =  notes.find((note)=>note.title ==newNoteData.title);
      
      if(noteTitle){
         const d = confirm("You can't add a exisiting title. default title will be added as the title, Are you sure?");
            if(!d){
                return null;
            }   
      }

       const noteId = notes.length+1;
       const addNote = {
            id: noteId , 
            title: newNoteData.title || `title ${noteId}` , 
            content : newNoteData.content,
        }

         const postNotes = async ()=>{
          await axios.post(url,addNote)
          .then(response=>{
            console.log("note added",response.data);
            fetchNotes();
          })
          .catch(error=>{
            console.log("error",error);
          })
      }
      postNotes();

        // setNotes((prev)=>([...prev,addNote]));
        setNewNoteData({
             id: 0 , 
            title: "" , 
            content : "",
        });

    }

    function handleDeleteNote(id){
      if(id) return null ;
    }

    function handleLoadNote(noteId){
        if(newNoteData.content){
            const d = confirm("The Unsaved works will be lost , Are you sure?");
            if(!d){
                return null
            }
        }
        const displaynote = notes.find((note)=>note.id == noteId);
        if(displaynote) { 
          return setNewNoteData((perv)=>({...perv,title:displaynote.title,content:displaynote.content}))
        
        };
    }

    return(
    <div className="h-screen p-6 bg-black text-gray-200 font-sans">
    <h1 className="text-3xl  mb-4">Note-Book</h1>
    <div className="flex space-x-4 h-[max(85%,400px)] bg-gray-900 shadow-lg rounded-2xl overflow-hidden">
    
    {/* Sidebar */}
    <div className="w-1/3 border-r border-gray-700 flex-none flex flex-col">
      <h2 className="text-center text-lg font-semibold py-3 border-b border-gray-700">
        Notes
      </h2>
      <ul className="flex-1 overflow-y-auto">
        {notes.map((note) => (
          <li key={note.id}>
            <button
              onClick={() => handleLoadNote(note.id)}
              className="w-full flex justify-between text-left px-4 py-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              {note.title}
              <TrashCan  onClick={()=>{handleDeleteNote(note.id)}}/>
            </button>
          </li>
        ))}
      </ul>
    </div>

    {/* Editor */}
    <div className="flex-1 p-4 flex flex-col">
      <div className="flex flex-warp justify-between items-center mb-3">
        <input
          type="text"
          value={newNoteData.title}
          onChange={(e) =>
            setNewNoteData((prev) => ({ ...prev, title: e.target.value }))
          }
          className="flex-1 bg-transparent border-b border-gray-600 focus:border-blue-500 outline-none text-xl font-semibold placeholder-gray-500"
          placeholder="Note title..."
        />
        <button
          onClick={handleAddNote}
          className="ml-3 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg shadow text-sm font-medium transition-colors"
        >
          Save
        </button>
      </div>

      <form className="flex-1">
        <textarea
          value={newNoteData.content}
          placeholder="Write your notes..."
          onChange={(e) => setNewNoteData((perv)=>({...perv,content:e.target.value}))}
          className="w-full h-full bg-gray-800 p-4 rounded-lg resize-none outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>
    </div>
  </div>
</div>

);}