import { CustomCanvas } from '../../src/Functions/Canvas';

test('weather icons are drawn on their forecast rows before the grid is ready', async () => {
    const canvas = new CustomCanvas(400, 160);
    await canvas.grid(10, 45, [['Time'], ['08'], ['09']], 30, [
        { iconPath: './img/weather/cloudy.png', posX: 150 },
        { iconPath: './img/weather/clearsky_day.png', posX: 250 }
    ]);

    // Sample the inside of each row, away from the text and horizontal rules.
    const hasIcon = (x: number, y: number) =>
        canvas.context.getImageData(x, y, 40, 36).data.some(value => value !== 0);
    expect(hasIcon(150, 15)).toBe(false);
    expect(hasIcon(150, 59)).toBe(true);
    expect(hasIcon(250, 59)).toBe(false);
    expect(hasIcon(250, 102)).toBe(true);
});

test('a missing symbol leaves its row blank without shifting later icons', async () => {
    const canvas = new CustomCanvas(400, 160);
    await canvas.grid(10, 45, [['Time'], ['08'], ['09']], 30, [
        { iconPath: './img/weather/unknown-symbol.png', posX: 150 },
        { iconPath: './img/weather/cloudy.png', posX: 150 }
    ]);

    expect(canvas.context.getImageData(150, 59, 40, 36).data.some(Boolean)).toBe(false);
    expect(canvas.context.getImageData(150, 102, 40, 36).data.some(Boolean)).toBe(true);
});
