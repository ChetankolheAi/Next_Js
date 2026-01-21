'use client';

import React, { useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { CgProfile } from 'react-icons/cg';
import { userDataContext } from '@/context/UserContext';
import {  useSession } from 'next-auth/react';

function Page() {
  const data = useContext(userDataContext);
   const { data: session } = useSession();
    console.log(data)
  const [name, setName] = useState('');
  const [frontendImage, setFrontendImage] = useState('');
  const [backendImage, setBackendImage] = useState();
  const imageInput = useRef(null);

  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
const finalName = name.trim() || session?.user?.name || "";
      formData.append('name', finalName);
      if (backendImage) formData.append('file', backendImage);

      const result = await axios.post('/api/edit', formData);
      data?.setUser(result.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (data?.user) {
      setName((data.user.name ) || '');
      setFrontendImage((data.user.image ) || '');
    }
  }, [data]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black px-4">
    
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute left-1/3 top-1/3 h-[220px] w-[220px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl">
      
        <div className="px-8 pt-8">
          <h1 className="text-3xl font-bold text-white text-center">Edit Profile</h1>
          <p className="text-sm text-white/60 text-center mt-2">
            Update your name and profile photo
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
     
          <div className="flex flex-col items-center gap-3">
            <div
              className="group relative h-[110px] w-[110px] rounded-full border border-white/30 bg-black/30 overflow-hidden cursor-pointer hover:border-blue-500/60 transition"
              onClick={() => imageInput.current?.click()}
            >
              <input
                type="file"
                accept="image/*"
                hidden
                ref={imageInput}
                onChange={handleImage}
              />

              {frontendImage ? (
                <Image
                  src={frontendImage}
                  fill
                  alt="profile"
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-white/70">
                  <CgProfile size={42} />
                </div>
              )}

            
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition text-xs font-medium text-white">
                  Change Photo
                </span>
              </div>
            </div>

            <p className="text-xs text-white/50">
              PNG, JPG up to ~5MB recommended
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white placeholder:text-white/40 outline-none
                         focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>

    
          <button
            disabled={loading}
            className="w-full rounded-xl py-3 font-semibold text-black bg-white hover:bg-white/90 active:scale-[0.99] transition
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>

         
          <p className="text-center text-xs text-white/40">
            Changes will be applied immediately.
          </p>
        </form>
      </div>
    </div>
  );
}

export default Page;
