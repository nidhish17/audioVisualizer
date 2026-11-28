import {createContext, useContext} from "react";

export const AnalyzerContext = createContext(null);

export const useAnalyzer = function () {
    return useContext(AnalyzerContext);
}
