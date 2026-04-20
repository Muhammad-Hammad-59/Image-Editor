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

      // Preset Filters
      const applyPresets = (presetName) => {
        switch(presetName) {
          case 'grayscale':
            setBrightness({ title: 'Brightness', bvalue: 100, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 100, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 100, min: 0, max: 100 });
            break;
          case 'sepia':
            setBrightness({ title: 'Brightness', bvalue: 90, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 60, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 30, min: 0, max: 100 });
            break;
          case 'warm':
            setBrightness({ title: 'Brightness', bvalue: 110, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 120, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 0, min: 0, max: 100 });
            break;
          case 'cool':
            setBrightness({ title: 'Brightness', bvalue: 95, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 130, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 0, min: 0, max: 100 });
            break;
          case 'vintage':
            setBrightness({ title: 'Brightness', bvalue: 85, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 80, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 5, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 10, min: 0, max: 100 });
            break;
          case 'hightcontrast':
            setBrightness({ title: 'Brightness', bvalue: 105, min: 0, max: 200 });
            setSaturation({ title: 'Saturation', bvalue: 150, min: 0, max: 200 });
            setInversion({ title: 'Inversion', bvalue: 0, min: 0, max: 100 });
            setGrayscale({ title: 'Grayscale', bvalue: 0, min: 0, max: 100 });
            break;
          default:
            resetFilters();
        }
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
            flipverimg,setFlipverimg,
            applyPresets

        }}>
            {children}
        </FilterContext.Provider>
    );

}
