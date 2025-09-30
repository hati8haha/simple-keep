import { useReducer, useEffect, useCallback } from 'react';
import type { Note } from '../type';
import type { Descendant } from 'slate';

const NotesActions = {
  LOAD_NOTES: 'LOAD_NOTES',
  ADD_NOTE: 'ADD_NOTE',
  UPDATE_NOTE: 'UPDATE_NOTE',
  DELETE_NOTE: 'DELETE_NOTE',
} as const;

type NotesAction =
  | { type: typeof NotesActions.LOAD_NOTES; payload: Note[] }
  | { type: typeof NotesActions.ADD_NOTE; payload: { content: Descendant[] } }
  | {
      type: typeof NotesActions.UPDATE_NOTE;
      payload: { id: string; content: Descendant[] };
    }
  | { type: typeof NotesActions.DELETE_NOTE; payload: { id: string } };

interface NotesState {
  notes: Note[];
  isLoaded: boolean;
}

const initialState: NotesState = {
  notes: [],
  isLoaded: false,
};

function notesReducer(state: NotesState, action: NotesAction): NotesState {
  switch (action.type) {
    case NotesActions.LOAD_NOTES:
      return {
        ...state,
        notes: action.payload,
        isLoaded: true,
      };

    case NotesActions.ADD_NOTE: {
      if (action.payload.content.length === 0) {
        return state;
      }
      const newNote: Note = {
        id: new Date().toISOString(),
        content: action.payload.content,
      };
      return {
        ...state,
        notes: [newNote, ...state.notes],
      };
    }

    case NotesActions.UPDATE_NOTE:
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id
            ? { ...note, content: action.payload.content }
            : note
        ),
      };

    case NotesActions.DELETE_NOTE:
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload.id),
      };

    default:
      return state;
  }
}

const STORAGE_KEY = 'simple-keep-notes';
const DEFAULT_NOTES: Note[] = [
  {
    id: '1',
    content: [
      {
        type: 'paragraph',
        children: [
          { text: 'This is your first note! Feel free to edit or delete it.' },
        ],
      },
    ],
  },
];

export function useNotes() {
  const [state, dispatch] = useReducer(notesReducer, initialState);

  // Load notes from localStorage on mount
  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes = JSON.parse(savedNotes) as Note[];
        dispatch({ type: NotesActions.LOAD_NOTES, payload: parsedNotes });
      } else {
        dispatch({ type: NotesActions.LOAD_NOTES, payload: DEFAULT_NOTES });
      }
    } catch (error) {
      console.error('Failed to load notes from localStorage:', error);
      dispatch({ type: NotesActions.LOAD_NOTES, payload: DEFAULT_NOTES });
    }
  }, []);

  // Save notes to localStorage whenever notes change (but only after initial load)
  useEffect(() => {
    if (state.isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
      } catch (error) {
        console.error('Failed to save notes to localStorage:', error);
      }
    }
  }, [state.notes, state.isLoaded]);

  // Action creators
  const addNote = useCallback((content: Descendant[]) => {
    dispatch({ type: NotesActions.ADD_NOTE, payload: { content } });
  }, []);

  const updateNote = useCallback((id: string, content: Descendant[]) => {
    dispatch({ type: NotesActions.UPDATE_NOTE, payload: { id, content } });
  }, []);

  const deleteNote = useCallback((id: string) => {
    dispatch({ type: NotesActions.DELETE_NOTE, payload: { id } });
  }, []);

  return {
    // State
    notes: state.notes,
    isLoaded: state.isLoaded,

    // Actions
    addNote,
    updateNote,
    deleteNote,
  };
}
