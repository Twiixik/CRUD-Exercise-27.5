import { useState } from "react";
import { useNavigate } from "react-router";

export default function CreatePage() {
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

    function handleCancel() {
        navigate(-1);
    }

    function handleSubmit(event) {
        // handle the Submit 
    }

    return (
        <div className="page">
            <div>
                <h1>Create User</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="">Name</label>
                    <input id="name" type="text" placeholder="Type a Name" onChange={e => setName(e.target.value)} />
                    <label htmlFor="">Title</label>
                    <input id="title" type="text" placeholder="Type a Title" onChange={e => setTitle(e.target.value)} />
                    <label htmlFor="">Email</label>
                    <input id="email" type="email" placeholder="Type an Email" onChange={e => setEmail(e.target.value)} />
                    <label htmlFor="">Image URL</label>
                    <input id="image" type="text" placeholder="Type an Image URL" onChange={e => setImage(e.target.value)} />
                    <label htmlFor="Image-preview"></label>
                    <img id="Image-preview" src={image ? image : "https://placehold.co/600x400?text=Paste+an+image+URL"} alt="Image Preview" onError={e=> (e.target.src = "https://placehold.co/600x400?text=Error+loading+image")} />
                    <div className="btns">
                        <button type="button" className="btn-cancel"  onClick={handleCancel}>
                            Cancel
                        </button>
                        <button>
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}