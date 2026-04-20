import { useContext,useState } from "react"
import React from "react"
import  './Componentstyle.css'
import { FilterContext } from "../context/context"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRotateLeft, faRotateRight ,faArrowRight,faArrowLeft} from '@fortawesome/free-solid-svg-icons'
 

export const Tools=()=>{
    const filterstate=useContext(FilterContext)
    const [activebtn,setActivebtn]=useState('brightness')






    const handleBrightness=(e)=>{
             const filtertype=filterstate.slidertitle.title.toLowerCase()
              

             switch (filtertype) {
                case 'brightness':
                  filterstate.setBrightness({ ...filterstate.brightness, bvalue: e.target.value });
                  break;
                case 'saturation':
                  filterstate.setSaturation({ ...filterstate.saturation, bvalue: e.target.value });
                  break;
                case 'inversion':
                  filterstate.setInversion({ ...filterstate.inversion, bvalue: e.target.value });
                  break;
                case 'grayscale':
                  filterstate.setGrayscale({ ...filterstate.grayscale, bvalue: e.target.value });
                  break;
                default:
                  break;
              }

            filterstate.setSlidertitle({
                title: filterstate[filtertype].title,
                bvalue: e.target.value,
                low: filterstate[filtertype].min,
                high: filterstate[filtertype].max
              })
    }

    const handleslider=(filtername)=>{
        filterstate.setSlidertitle({
          title: filterstate[filtername].title,
          bvalue: filterstate[filtername].bvalue,
          low:filterstate[filtername].min,
          high:filterstate[filtername].max
        })
    }

    const avctivbutton=(e)=>{
        const typename=e.target.name;
        
        switch(e.target.name){
            case 'brightness':
                setActivebtn('brightness');
                handleslider(typename);
                
                break;
            case 'saturation':
                setActivebtn('saturation');
                console.log(typename)
                handleslider(typename);
                handleslider(typename);
                break;
            case 'inversion':
                setActivebtn('inversion');
                handleslider(typename);
                break;
            case 'grayscale':
                setActivebtn('grayscale');
                handleslider(typename);
                break; 
            default:
                setActivebtn('brightness');
                handleslider(typename);
        }
    }

    const handlerotation=(e)=>{
        switch(e.target.name){
                case 'rotateright':
                filterstate.setRotateimg(filterstate.rotateimg+90)
                break;
                case 'rotateleft':
                filterstate.setRotateimg(filterstate.rotateimg-90)
                break;
                case 'fliphorizontal':
                filterstate.setFliphorimg(filterstate.fliphorimg === 1 ? -1 : 1);
                break;
                case 'flipvertical':
                filterstate.setFlipverimg(filterstate.flipverimg === 1 ? -1 : 1);
                break;
                default:
                    break;
        }
    }
    
    return(
        <div className="toolsBlock"> 
      

        
          <div className="editingtools">
            
          <div className="buttonbox">
         
          <button 
          className={`filterbutton ${activebtn==='brightness' && 'activefilterbutton'}`}
          name="brightness" 
          onClick={avctivbutton}
          >Brightness</button>
          <button 
          onClick={avctivbutton}
          className={`filterbutton ${activebtn==='saturation' && 'activefilterbutton'}`}
          name="saturation"
          >Saturation</button>
          <button 
          onClick={avctivbutton}
          className={`filterbutton ${activebtn==='inversion' && 'activefilterbutton'}`}
          name="inversion"
          >Inversion</button>
          <button 
          onClick={avctivbutton}
          className={`filterbutton ${activebtn==='grayscale' && 'activefilterbutton'}`}
          name="grayscale"
          >Grayscale</button>
          </div>


          <div className="filterslider">
          <p>{filterstate.slidertitle.bvalue}%</p>
          <label htmlFor="filterSlider" >{filterstate.slidertitle.title}</label>
          <input type="range" min={filterstate.slidertitle.low} max={filterstate.slidertitle.high} value={filterstate.slidertitle.bvalue} onChange={handleBrightness} id="filterSlider"/> 
          </div>


          <div className="rotateimage">
            <p>Rotation</p>
            <div className="rotatebtn">
            <button className="rotatebtnstyle" name="rotateright" onClick={handlerotation}>  <FontAwesomeIcon icon={faRotateRight} /></button>
            <button className="rotatebtnstyle" name="rotateleft" onClick={handlerotation}>  <FontAwesomeIcon icon={faRotateLeft}/></button>
            <button className="rotatebtnstyle" name="fliphorizontal" onClick={handlerotation}>  <FontAwesomeIcon icon={faArrowRight} /></button>
            <button className="rotatebtnstyle" name="flipvertical"  onClick={handlerotation}>  <FontAwesomeIcon icon={faArrowLeft} /></button>
            </div>
          </div>


          <div className="restartbutton">
                <button className="resetbtn" onClick={filterstate.resetFilters}>Reset Filter</button>
          </div>

          <div className="presetsection">
            <p style={{margin: '0 0 10px 0', fontWeight: 'bold'}}>Presets</p>
            <div className="presetbuttonbox">
              <button className="presetbtn" onClick={() => filterstate.applyPresets('grayscale')} title="Grayscale">B&W</button>
              <button className="presetbtn" onClick={() => filterstate.applyPresets('sepia')} title="Sepia">Sepia</button>
              <button className="presetbtn" onClick={() => filterstate.applyPresets('warm')} title="Warm Tone">Warm</button>
              <button className="presetbtn" onClick={() => filterstate.applyPresets('cool')} title="Cool Tone">Cool</button>
              <button className="presetbtn" onClick={() => filterstate.applyPresets('vintage')} title="Vintage">Vintage</button>
              <button className="presetbtn" onClick={() => filterstate.applyPresets('hightcontrast')} title="High Contrast">Contrast</button>
            </div>
          </div>

          </div>

      

        </div>
    )
 }

export default Tools;