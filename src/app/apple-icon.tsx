import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same sun as the logo and app/icon.svg, on the brand navy (iOS rounds the corners itself).
const SUN_RAYS =
  "M302 162 Q301 152 310 160 L366 225 Q370 231 362 233 L317 249 Q310 251 310 243Z M380 229 L431 121 Q435 112 436 124 L445 237 Q446 245 438 244 L386 238 Q377 237 380 229Z M453 251 L555 185 Q566 179 560 190 L493 276 Q489 282 483 277 L453 260 Q446 256 453 251Z M493 297 L594 282 Q605 281 596 289 L508 351 Q501 356 499 349 L488 305 Q486 299 493 297Z M504 371 Q505 364 512 369 L592 428 Q601 437 589 436 L496 425 Q488 424 490 417Z M472 438 Q478 432 482 440 L540 534 Q545 545 534 539 L439 489 Q432 485 438 479Z M379 498 Q376 490 385 490 L426 485 Q434 484 434 493 L420 594 Q418 605 414 594Z M317 484 Q319 478 326 481 L363 497 Q370 500 365 507 L298 579 Q290 587 293 575Z M251 418 Q256 412 261 419 L285 452 Q290 458 283 462 L157 509 Q146 513 154 504Z M148 351 L247 323 Q255 321 254 330 L249 381 Q248 389 240 386 L148 358 Q139 355 148 351Z M182 201 Q175 191 186 195 L286 250 Q293 253 288 259 L265 292 Q261 298 255 292Z";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1b2a49",
      }}
    >
      <svg width="140" height="144" viewBox="136 108 472 500">
        <g fill="#FFC316" stroke="#FFC316" strokeWidth="6" strokeLinejoin="round">
          <ellipse cx="373" cy="362" rx="113" ry="116" />
          <path d={SUN_RAYS} />
        </g>
      </svg>
    </div>,
    size,
  );
}
