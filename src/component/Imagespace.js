 import { useContext } from "react"
 import React from "react"
 import  './Componentstyle.css'
 import { useState,useRef } from "react"
 import { FilterContext } from "../context/context"


  

 const Imagespace=()=>{
    const [selectedImg, setselectedImg]=useState(null);
    const[imgFolder,setimgFolder]=useState(null)
    const [isDragging, setIsDragging]=useState(false);
    const canvasRef = useRef(null);
    const imgRef = useRef(null);


    const filterState=useContext(FilterContext);

    const handleDragOver=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }

    const handleDragLeave=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }

    const handleDrop=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please drop a valid image file');
                return;
            }
            
            // Validate file size (max 10MB)
            const maxSize = 10 * 1024 * 1024;
            if (file.size > maxSize) {
                alert('Image size must be less than 10MB');
                return;
            }
            
            setselectedImg(file);
            filterState.resetFilters();
        }
    }

    const handleFileChange=(event)=>{
        const file = event.target.files[0];
        
        // Validate file type
        if (!file) return;
        
        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file');
            return;
        }
        
        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            alert('Image size must be less than 10MB');
            return;
        }
        
        setselectedImg(file);
    }

  

    const handleSaveImage =  (event) => {
        if (!selectedImg) {
            alert('Please select an image first');
            return;
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = imgRef.current;
        
        if (!img.complete || img.naturalWidth === 0) {
            alert('Image is not fully loaded yet');
            return;
        }
    
        // Set canvas size to match image
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
    
        // Save current context state
        ctx.save();
    
        // Move the context origin to the center of the canvas
        ctx.translate(canvas.width / 2, canvas.height / 2);
    
        // Apply transformations
        ctx.rotate((filterState.rotateimg * Math.PI) / 180);
        ctx.scale(filterState.fliphorimg, filterState.flipverimg);
    
        // Apply filters
        ctx.filter = `
          brightness(${filterState.brightness.bvalue}%)
          saturate(${filterState.saturation.bvalue}%)
          invert(${filterState.inversion.bvalue}%)
          grayscale(${filterState.grayscale.bvalue}%)
        `;
    
        // Draw the image centered at the new origin
        ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
    
        // Restore the context to its original state
        ctx.restore();
    
        // Create a link to download the image
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/jpeg');
        link.download = 'image.jpg';
    
        // Simulate a click on the link to prompt the user to save the file
        link.click();
      
      };

      const dynamicStyle={
        transform: `
        rotate(${filterState.rotateimg}deg)
        scaleX(${filterState.fliphorimg})
        scaleY(${filterState.flipverimg})
      `, 
        filter: `
        brightness(${filterState.brightness.bvalue}%)
        saturate(${filterState.saturation.bvalue}%)
        invert(${filterState.inversion.bvalue}%)
        grayscale(${filterState.grayscale.bvalue}%)
      `,
      }
      
 
    return(
        <div className="imageBlock"> 
        
             <div className="image-space" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} style={{backgroundColor: isDragging ? '#B8E0DD' : '#DEE2E6', transition: 'background-color 0.3s ease'}}>
                 {selectedImg ? (
                   <img  ref={imgRef} src={URL.createObjectURL(selectedImg)} id="imagesize" style={dynamicStyle} alt="Edited image" />
                 ) : (
                   <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999', flexDirection: 'column', gap: '10px', textAlign: 'center', padding: '20px'}}>
                     <div style={{fontSize: '24px'}}>📁</div>
                     <div>Drag & drop an image here or click "Choose Image"</div>
                   </div>
                 )}
             </div>
             <div className="image-buttons">
               <label htmlFor="fileinput" className="chooseimage">Choose Image</label>
               <input type="file" id="fileinput" onChange={handleFileChange} accept="image/*" onInput={filterState.resetFilters} />
               <button  id="saveimage" onClick={handleSaveImage} >Save Image</button>
             </div>
             <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
    )
 }

 export default Imagespace;