import svgPaths from '../imports/svg-86a6146jfm';

function Battery() {
  return (
    <div className="absolute contents right-[32.57px] top-[22.6px]" data-name="Battery">
      <div className="absolute border border-foreground border-solid h-[13px] opacity-[0.35] right-[34.8px] rounded-[4.3px] top-[22.6px] w-[25px]" data-name="Border" />
      <div className="absolute h-[4px] right-[32.57px] top-[27.27px] w-[1.328px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
          <path d={svgPaths.p32d253c0} fill="currentColor" className="text-foreground" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-foreground h-[9px] right-[37px] rounded-[2.5px] top-[24.6px] w-[21px]" data-name="Capacity" />
    </div>
  );
}

function TimeStyle() {
  return (
    <div className="absolute h-[22px] left-[43px] overflow-clip top-[18px] w-[54px]" data-name="Time Style">
      <p className="absolute font-semibold leading-[22px] left-[27px] text-[17px] text-foreground text-center top-[calc(50%-11px)] translate-x-[-50%] w-[54px]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif', fontVariationSettings: "'wdth' 100" }}>
        9:41
      </p>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="fixed bg-background h-[53px] left-0 right-0 top-0 z-50 w-[440px] mx-auto" data-name="Bars/Status Bars/iPhone/Light">
      <Battery />
      <div className="absolute inset-[43.77%_15.26%_33.4%_80.84%]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
          <path d={svgPaths.p2b6fb00} fill="currentColor" className="text-foreground" id="Wifi" />
        </svg>
      </div>
      <div className="absolute inset-[43.58%_20.86%_33.77%_74.77%]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12">
          <path d={svgPaths.p367a5c00} fill="currentColor" className="text-foreground" id="Cellular Connection" />
        </svg>
      </div>
      <TimeStyle />
    </div>
  );
}
