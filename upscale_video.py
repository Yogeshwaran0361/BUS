import cv2
import numpy as np

source = "assets/brand-film.mp4"
target = "assets/brand-film-fullhd-v2.mp4"
capture = cv2.VideoCapture(source)
fps = capture.get(cv2.CAP_PROP_FPS) or 30
writer = cv2.VideoWriter(target, cv2.VideoWriter_fourcc(*"mp4v"), fps, (1920, 1080))

while True:
    ok, frame = capture.read()
    if not ok:
        break
    height, width = frame.shape[:2]
    scale = min(1920 / width, 1080 / height)
    foreground = cv2.resize(frame, (round(width * scale), round(height * scale)), interpolation=cv2.INTER_LANCZOS4)
    background = cv2.resize(frame, (1920, 1080), interpolation=cv2.INTER_LINEAR)
    background = cv2.GaussianBlur(background, (0, 0), 24)
    background = cv2.convertScaleAbs(background, alpha=0.35, beta=0)
    canvas = background
    y = (1080 - foreground.shape[0]) // 2
    x = (1920 - foreground.shape[1]) // 2
    canvas[y:y + foreground.shape[0], x:x + foreground.shape[1]] = foreground
    writer.write(canvas)

capture.release()
writer.release()
