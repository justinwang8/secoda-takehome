import { useSuspenseQuery } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchBlogPost, saveBlogPost, type BlogPost } from '../api';
import { usePostMutation } from '../hooks/usePostMutation';
import LivePreview from '../components/LivePreview';
import SaveButton from '../components/SaveButton';

function EditorPage() {
    const dirtyRef = useRef(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    
    const { data: post } = useSuspenseQuery<BlogPost>({
        queryKey: ['blog', '12345'],
        queryFn: () => fetchBlogPost('12345'),
    })

    useEffect(() => {
        if(post) {
            setTitle(post.title);
            setContent(post.content);
        }
    }, [post])

    const mutation = usePostMutation<BlogPost, BlogPost>(saveBlogPost, {
        onSuccess: () => {
            dirtyRef.current = false;
        }
    });

    const handleSave = useCallback(() => {
        if (!post) return;
        mutation.mutate({ ...post, title, content });
    }, [post, title, content, mutation])

    return (
        <div className="bg-white min-h-screen w-full">
            <div className="p-6">
                <h1 className="text-2xl font-semibold mb-6">Blog Editor</h1>
                
                {dirtyRef.current && (
                    <div className="mb-4 text-orange-600 text-sm flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        Unsaved changes
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded bg-white text-black"
                        placeholder="Enter title..."
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            dirtyRef.current = true;
                        }}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Content</label>
                        <textarea
                            className="w-full h-96 p-3 border border-gray-300 rounded font-mono text-sm bg-white text-black"
                            placeholder="# Start writing...&#10;&#10;Use **bold** and # headers"
                            value={content}
                            onChange={(e) => {
                                setContent(e.target.value);
                                dirtyRef.current = true;
                            }}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">Preview</label>
                        <div className="h-96 p-3 border border-gray-300 rounded bg-gray-50 overflow-auto">
                            <LivePreview content={content}/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                        {mutation.isSuccess && !dirtyRef.current && (
                            <span className="text-green-600">✓ Saved</span>
                        )}
                    </div>
                    <SaveButton
                        onSave={handleSave}
                        disabled={!dirtyRef.current || mutation.isPending}
                        isSaving={mutation.isPending}
                    />
                </div>
            </div>
        </div>
    )
}

export default EditorPage
