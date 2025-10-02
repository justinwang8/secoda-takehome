import React from 'react';

interface Props {
    onSave: () => void;
    disabled: boolean;
    isSaving: boolean;
}

function SaveButton({ onSave, disabled, isSaving} : Props) {
    return (
        <button
            onClick={onSave}
            disabled={disabled}
            className={`px-4 py-2 rounded text-white ${
                disabled 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700'
            }`}
        >
            {isSaving ? 'Saving...' : 'Save'}
        </button>
    )
}

export default React.memo(SaveButton);
