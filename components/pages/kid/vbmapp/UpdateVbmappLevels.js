import React from "react";
import {ModalContent} from "../components/Modal/styled";

// eslint-disable-next-line func-names
const UpdateVBMappLevels = ( vbmapps ) => {
    let firstLevel = <></>;
    let secondLevel = <></>;
    let thirdLevel = <></>;
    let updated = false;
    let last_vbmapp_interpretations = Object.values(vbmapps);
    if (last_vbmapp_interpretations.length > 0) {
        last_vbmapp_interpretations = last_vbmapp_interpretations[last_vbmapp_interpretations.length - 1];
        last_vbmapp_interpretations = last_vbmapp_interpretations.interpretations;
        if (last_vbmapp_interpretations.level_1) {
            firstLevel = (<div><h5>Первый уровень VB-MAPP</h5>
                <ModalContent>
                    {last_vbmapp_interpretations.level_1}
                </ModalContent>
                <br/>
            </div>);
            updated = true;
        }
        if (last_vbmapp_interpretations.level_2) {
            secondLevel = (<div>
                <h5>
                    Второй уровень VB-MAPP
                </h5>
                <ModalContent>
                    {last_vbmapp_interpretations.level_2}
                </ModalContent>
                <br/>
            </div>);
            updated = true;
        }
        if (last_vbmapp_interpretations.level_3) {
            thirdLevel = (<div>
                <h5>
                    Третий уровень VB-MAPP
                </h5>
                <ModalContent>
                    {last_vbmapp_interpretations.level_3}
                </ModalContent>
                <br/>
            </div>);
            updated = true;
        }
    }
    return { firstLevel, secondLevel, thirdLevel, updated };
}

export default UpdateVBMappLevels;