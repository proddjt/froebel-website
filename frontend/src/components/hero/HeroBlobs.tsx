import { Box } from "@mantine/core";

export default function HeroBlobs() {
  return (
    <Box
      component="svg"
      viewBox="0 0 600 520"
      fill="none"
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "-10% -8% -12% -9%",
        width: "117%",
        height: "122%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "visible",
      }}
    >
      {/* Warm yellow blob (top-left & bottom-right) */}
      <path
        d="M118 42C195 14 292 48 378 86C464 124 548 168 552 262C556 356 498 468 408 492C318 516 202 468 124 412C46 356 18 268 28 176C38 84 41 70 118 42Z"
        fill="#FCD869"
      />
      {/* Soft sky-blue blob (mid-left & right side) */}
      <path
        d="M465 98C536 122 578 198 564 282C550 366 488 430 402 452C316 474 166 476 92 426C18 376 6 264 38 182C70 100 174 88 268 78C362 68 394 74 465 98Z"
        fill="#B7E3F0"
        fillOpacity="0.88"
      />
    </Box>
  );
}
