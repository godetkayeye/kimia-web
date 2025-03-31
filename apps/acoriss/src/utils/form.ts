export function jsonToFormData(data: any): FormData {
    const formData = new FormData();

    function appendFormData(data: any, parentKey?: string) {
        if (data && typeof data === 'object' && !(data instanceof File)) {
            Object.keys(data).forEach(key => {
                const value = data[key];
                const finalKey = parentKey ? `${parentKey}[${key}]` : key;

                if (value instanceof File) {
                    formData.append(finalKey, value);
                } else if (Array.isArray(value)) {
                    value.forEach((item, index) => {
                        if (item instanceof File) {
                            formData.append(`${finalKey}[${index}]`, item);
                        } else if (typeof item === 'object') {
                            appendFormData(item, `${finalKey}[${index}]`);
                        } else {
                            formData.append(`${finalKey}[]`, item);
                        }
                    });
                } else if (value && typeof value === 'object') {
                    appendFormData(value, finalKey);
                } else if (value !== undefined && value !== null) {
                    formData.append(finalKey, value.toString());
                }
            });
        } else if (data instanceof File) {
            formData.append(parentKey || 'file', data);
        } else if (data !== undefined && data !== null) {
            formData.append(parentKey || 'value', data.toString());
        }
    }

    appendFormData(data);
    return formData;
}