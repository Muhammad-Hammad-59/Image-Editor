import { createContext , useState} from "react";


export const FilterContext=createContext(null);

// const initialState = {
//     brightness: 100,
//     saturation: 100,
//     contrast: 100,
//     hue: 0,
//   };


export const FilterProvider=({children})=>{
    // const [state, dispatch] = useReducer(reducer, initialState);


    const resetFilters = () => {
        setBrightness({ title: 'Brightness', bvalue: 100, min: 0, max: 200 });
        setSaturation({ title: 'Saturation', bvalue: 100, min: 0, max: 200 });
        setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
        setGrayscale({ title: 'Grayscale', bvalue: 0, min: 0, max: 100 });
        setSlidertitle({ title: 'Brightness', bvalue: 100, low: 0, high: 200 });
        setFliphorimg(1);
        setFlipverimg(1);
        setRotateimg(0);
      };

    const [rotateimg,setRotateimg]=useState(0);
    const [fliphorimg,setFliphorimg]=useState(1);
    const [flipverimg,setFlipverimg]=useState(1);


    const [brightness,setBrightness]=useState({
        title: 'Brightness',
        bvalue: 100,
        min:0,
        max:200
    });
    const [saturation,setSaturation]=useState({
        title: 'Saturation',
        bvalue: 100,
        min:0,
        max:200
    });
    const [inversion,setInversion]=useState({
        title: 'Inversion',
        bvalue: 0,
        min:0,
        max:100
    });
    const [grayscale,setGrayscale]=useState({
        title: 'Grayscale',
        bvalue:0,
        min:0,
        max:100
    });
    const [slidertitle,setSlidertitle]=useState( {
        title: 'Brightness',
        bvalue: 100,
        low:0,
        high:200
    })

    return(

        <FilterContext.Provider value={{
            brightness,setBrightness,
            saturation,setSaturation,
            inversion,setInversion,
            grayscale,setGrayscale,
            slidertitle,setSlidertitle,
            resetFilters,rotateimg,setRotateimg,
            fliphorimg,setFliphorimg,
            flipverimg,setFlipverimg

        }}>
            {children}
        </FilterContext.Provider>
    );

}

 
