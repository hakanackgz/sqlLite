interface Note{
    id?:number,
    title:string,
    description:string,
    date:string,
    type:string
}

interface NotesState{
    notes:Note[]
}

export type {Note,NotesState}