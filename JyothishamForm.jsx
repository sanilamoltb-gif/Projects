import React, { useState } from "react";
import { IndicTransliterate } from "@ai4bharat/indic-transliteration";

function JyothishamForm() {
    const handleChange = () => { };
    const [text, setText] = useState('');

    return (
        <div style={styles.container}>
  <h2 style={styles.title}>ഹരി ശ്രീ ഗണപത്യേ നമഃ അവിഘ്നമസ്തു.</h2>

            {/* Text Boxes */}
            {/* <div style={styles.row}>
                <label style={styles.label}>പേര് :</label>
                <input type="text" style={styles.input} />
            </div>

            <div style={styles.row}>
                <label style={styles.label}>ജനന സ്ഥലം :</label>
                <input type="text" style={styles.input} />
            </div>

            <div style={styles.row}>
                <label style={styles.label}>അച്ഛന്റെ പേര് :</label>
                <input type="text" style={styles.input} />
            </div> */}

            {/* Dropdowns */}
           
             <div style={styles.row}>
                <label style={styles.label}>കൊല്ലവർഷം :</label>
                <select style={styles.input}>
                    <option>1200</option>
                    <option>1300</option>
                    <option>1400</option>
                    <option>1500</option>
                    <option>1600</option>
                     <option>1700</option>
                </select>
                 <label style={styles.label}>ആം ആണ്ടു</label>
                   <label style={styles.label}>മാസം :</label>
                <select style={styles.input}>
                    <option>തിരഞ്ഞെടുക്കുക</option>
                    <option>ചിങ്ങം</option>
                    <option>കന്നി</option>
                    <option>തുലാം</option>
                    <option>വൃശ്ചികം</option>
                     <option>ധനു</option>
                </select>
                 <label style={styles.label}>മാസം</label>
                 
            </div>

            <div style={styles.row}>
             
                 <label style={styles.label}>നക്ഷത്രം :</label>
                <select style={styles.input}>
                    <option>തിരഞ്ഞെടുക്കുക</option>
                    <option>അശ്വതി</option>
                    <option>ഭരണി</option>
                    <option>കാർത്തിക</option>
                </select>
                <label style={styles.label}>date :</label>
                 {/* Date Pickers */}
            {[...Array(1)].map((_, i) => (
                <div style={styles.row} key={i}>
                    <label style={styles.label}>തീയതി  :</label>
                    <input type="date" style={styles.input} />
                </div>
            ))}
            </div>

            
<div><label style={styles.label}>ദീപം :</label></div>
            <div style={styles.row}>
                
                <select style={styles.input}>
                    <option>തിരഞ്ഞെടുക്കുക</option>
                    <option>കിഴക്കു പടിഞ്ഞാറു</option>
                    <option>തെക്കുകിഴക്ക്</option>
                </select>
                 <label style={styles.label}>തിരി :</label>
                <select style={styles.input}>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>6</option>
                </select>
            </div>

           

            <div style={styles.row}>
                <label style={styles.label}>തല്‍ക്കാല പൂജ : ഉദയതി :</label>
                <select style={styles.input}>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                </select>
                നാഴിക <input type="text" style={styles.input} /> വിനഴിക
            </div>
<div style={styles.row}>
                <label style={styles.label}>ശൂരം</label>
                <select style={styles.input}>
                    <option>വലത്</option>
                    <option>ഇടത്ത്</option>
                   
                </select>
                ഭൂതനു <input type="text" style={styles.input} /> 
            </div>
<div style={styles.row}>
                <label style={styles.label}>വാക്യ0 എല്ലാ പ്രശ്‌നങ്ങളും കണ്ടുപിടിച്ചു തീർത്തു തരനുള്ള വഴികൾ പറഞ്ഞു തരണം</label>
                
                <label style={styles.label}>താംബൂലം</label>
                <select style={styles.input}>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                </select>
                താംബൂലം രാശി  <select style={styles.input}>
                    
                    <option>ചിങ്ങം</option>
                    <option>കന്നി</option>
                    <option>തുലാം</option>
                    <option>വൃശ്ചികം</option>
                     <option>ധനു</option>
                </select>
            </div>
<div style={styles.row}>
    
                <label style={styles.label}>താംബൂലം ഗ്രഹങ്ങൾ</label>
                <select style={styles.input}>
                    <option>സൂര്യൻ</option>
                    <option>ചന്ദ്രൻ</option>
                    <option>☿️ ബുധൻ</option>
                </select>
                ആരൂഢം രാശി  <select style={styles.input}>
                    
                    <option>ചിങ്ങം</option>
                    <option>കന്നി</option>
                    <option>തുലാം</option>
                    <option>വൃശ്ചികം</option>
                     <option>ധനു</option>
                </select>
            </div>
<div style={styles.row}>
    
                <label style={styles.label}>🌙 12 ഉദയ രാശികൾ</label>
                <select style={styles.input}>
                    <option>മേടം</option>
                    <option>ഇടവം</option>
                    <option>മിഥുനം</option>
                     <option>കർക്കിടകം</option>
                     <option>ചിങ്ങം</option>
                       <option>കന്നി</option>
                </select>
                ലഗ്ന നവാംശകം 
                 <select style={styles.input}>
                    
                    <option>ഇടവം</option>
                    <option>വൃശ്ചികം</option>
                    <option>ചിങ്ങം</option>
                    <option>മിഥുനം</option>
                     <option>ധനു</option>
                </select>
            </div>
   <div style={styles.row}>
        
 <label style={styles.label2}>പരിഹാരങ്ങൾ</label>
 </div>
<div>
  <label style={styles.label2}>താഴെ ഒഴിവു നോക്കി നിശ്ചയിച്ചിരിക്കുന പരിഹാരങ്ങൾ</label>
 </div>
             
    <label style={styles.label}>Temples and locations</label>  
  <div style={styles.row}>
     <label style={styles.label}>Location</label>
                <select style={styles.input}>    
                     <option>Kottayam</option>
                     <option>Thiruvanthapuram</option>
   \             </select>         
            
       <label style={styles.label}>Temples name</label>
                <select style={styles.input}>
                    <option>xxxxx</option>
                     <option>xxxxx</option>
                </select>       
                 <label style={styles.label}>വഴിപാടുകൾ</label>
                <select style={styles.input}>
                    <option>xxxxxxcsdfdsdgfgfdf</option>
                     <option>ZZZZgfdgfgdfdfZZ</option>
                       <option>YYYgggggYY</option>
                </select> 
                
                </div>   
            
         <div style={styles.row}>
                   <label style={styles.label}>പിതൃക്കൾ </label>
                
                
                 <select style={styles.input}>
                    <option>xxxxxxdfsdfdgggggggggggggggggggggggggggggggg</option>
                     <option>ZZZZZZ</option>
                       <option>YYYYY</option>
                          </select>  
                          </div> 
            <div style={styles.row}>          
    <label htmlFor="message" style={{ display: 'block', marginBottom: 8 }}>
        Enter your message:
      </label>
      <textarea
        id="message"
        rows="5"
        cols="40"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text here..."
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          resize: 'vertical', // allows resizing vertically
        }}
      />
      <p style={{ marginTop: 10 }}>You typed: {text}</p>  
      </div>
      <div style={styles.row}> 
      <IndicTransliterate
        lang="ml"
        value={text}
        onChangeText={(mlText) => setText(mlText)}
        renderComponent={(props) => (
          <textarea
            {...props}
            rows="4"
            cols="40"
            placeholder="Type English here..."
          />
        )}
      />

      <p><strong>Malayalam Output:</strong></p>
      <p>{text}</p>
      </div>
    











{/*
 
            {[...Array(1)].map((_, i) => (
                <div style={styles.row} key={i}>
                    <label style={styles.label}>തീയതി  :</label>
                    <input type="date" style={styles.input} />
                </div>
            ))}*/}
           
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "900px",
        margin: "30px auto",
        padding: "25px 30px",
        background: "#fffaf2",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        fontFamily: "Noto Serif Malayalam, serif",
        border: "1px solid #e6dcc7"
    },
    title: {
        textAlign: "center",
        marginBottom: "25px",
        fontSize: "22px",
        color: "#7a3e00",
        letterSpacing: "1px"
    },
    row: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "14px",
        flexWrap: "wrap"
    },
    label: {
        minWidth: "120px",
        fontWeight: "600",
        color: "#4a2c00"
    },
     label2: {
        minWidth: "120px",
        fontWeight: "600",
        color: "#004a14ff"
    },
    input: {
        padding: "8px 10px",
        borderRadius: "6px",
        border: "1px solid #cbbba0",
        fontSize: "14px",
        outline: "none",
        backgroundColor: "#fff",
        transition: "border 0.2s",
        flex: 1
    }
};


export default JyothishamForm;
