export interface ModalData {
    showPrimaryBtn: boolean;
    showLoaderImg: boolean;
    isStatic: boolean;
    title: string;
    message: string;
    fnAfterClose: (() => void) | null;
    fnSecondaryBtn: (() => void) | null;
    fnPrimaryBtn: (() => void) | null;
    primaryBtnText: string;
    secondaryBtnText: string | null;
    showSecondaryBtn: boolean;
    showModal: boolean;
    [key: string]: any;
}

export interface DialogOptions {
    message: string;
    title?: string;
    isStatic?: boolean;
    fnAfterClose?: (() => void) | null;
    sPrimaryTextBtn?: string;
    sSecondaryTextBtn?: string | null;
    fnSecondaryBtn?: (() => void) | null;
    secondaryBtnText?: string | null;
    fnPrimaryBtn?: (() => void) | null;
}

// Define the interface for properties used in the pop-up data
export interface ModalProperty {
    key: string;
    value: any;
}
