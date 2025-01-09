import { defineStore } from 'pinia';
import { ModalData, ModalProperty, DialogOptions } from '@/types/modal';
// Define the Pinia store for managing modal state
export const useModalStore = defineStore('ModalStore', {
    // Define the initial state of the store
    state: (): ModalData => {
        return {
            showModal: false,
            showLoaderImg: false,
            isStatic: false,
            title: '',
            message: '',
            showPrimaryBtn: false,
            fnAfterClose: null,
            fnSecondaryBtn: null,
            fnPrimaryBtn: null,
            primaryBtnText: 'Aceptar',
            secondaryBtnText: null,
            showSecondaryBtn: false,
            showFullHide: false,
        };
    },
    // Define the actions (methods) for the store
    actions: {
        // Method to update properties of the modal state
        changePopData(aProperties: ModalProperty[]) {
            aProperties.forEach((oProp) => {
                if (this.hasOwnProperty(oProp.key)) {
                    this[oProp.key] = oProp.value;
                    // If the key is 'showLoader', set the loader image to true
                    if (oProp.key === 'showLoader') this.showLoaderImg = true;
                }
            });
        },
        // Method to show or hide the dialog based on the status
        showHideDialog(status: string): void {
            this.showModal = status === 'show';
            // If the status is not 'show', reset the dialog options
            if (status !== 'show') this.resetDialogOp();
        },
        // Method to show the loader with optional title and message
        showLoader({ message, title = '', bFullHide = false }) {
            this.showPrimaryBtn = false;
            this.showSecundaryBtn = false;
            this.showLoaderImg = true;
            this.title = title;
            this.message = message;
            this.showModal = true;
            this.showFullHide = bFullHide;
            this.isStatic = true;
        },
        // Method to show a basic dialog with various options
        showBasicDialog({
            message,
            title = '',
            fnAfterClose = null,
            isStatic = false,
            sPrimaryTextBtn = 'Aceptar',
            secondaryBtnText = null,
            fnSecondaryBtn = null,
            fnPrimaryBtn = () => this.showHideDialog('hide'),
        }: DialogOptions) {
            this.showPrimaryBtn = true;
            this.showLoaderImg = false;
            this.title = title;
            this.message = message;
            this.fnAfterClose = fnAfterClose;
            this.fnSecundaryBtn = fnSecondaryBtn;
            this.fnPrimaryBtn = fnPrimaryBtn;
            this.primaryBtnText = sPrimaryTextBtn;
            this.secundaryBtnText = secondaryBtnText;
            this.showSecundaryBtn = secondaryBtnText !== null;
            this.showModal = true;
            this.isStatic = isStatic;
        },
        // Method to reset the dialog options to their default values
        resetDialogOp() {
            this.showModal = false;
            this.title = '';
            this.message = '';
            this.showLoaderImg = false;
            this.showFullHide = false;
            this.showSecundaryBtn = false;
            this.showPrimaryBtn = true;
            this.primaryBtnText = '';
            this.secundaryBtnText = null;
            this.fnAfterClose = null;
            this.fnSecundaryBtn = null;
            this.fnPrimaryBtn = null;
            this.isStatic = false;
        },
    },
});
