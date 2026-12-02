// rasterizePath
async function rasterizePath(pathString, color) {
    const canvas = new OffscreenCanvas(800, 1280),
        context = canvas.getContext('2d'),
        path = new Path2D(pathString);
    context.lineWidth = 8;
    context.fillStyle = color;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.fill(path);
    context.stroke(path);
    return canvas.convertToBlob();
}

const color = document.getElementById('color-ratserizer'),
    TEXTAREA = document.getElementById('TEXTAREA');
document.getElementById('rasterize').addEventListener('click',
    () => rasterizePath(TEXTAREA.value, color.value)
        .then(URL.createObjectURL).then(objectURL => {
            const url = objectURL, a = document.createElement('a');
            const {promise, resolve} = Promise.withResolvers();
            a.href = url;
            a.download = Date();
            a.click();

            setTimeout(() => {
                URL.revokeObjectURL(url);
                resolve(undefined);
            }, 1000);
            return promise;
        }));
//
