import { raidAction } from "../actions/raidAction";

interface RaidCTAProps {
  raidId: number;
  isCooldown: boolean;
  setModalData: Function;
}

export default function RaidCTA({
  raidId,
  isCooldown,
  setModalData,
}: RaidCTAProps) {
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await raidAction(formData);

    if (typeof result !== "string") {
      setModalData(result);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex justify-center pb-5">
        <input type="hidden" name="raidId" value={raidId} />
        <button
          disabled={isCooldown}
          className={
            isCooldown
              ? "trackind-widest mt-8 w-full rounded-xl bg-slate-700 py-3 text-xs font-black text-slate-400 uppercase"
              : "mt-8 w-full cursor-pointer rounded-xl bg-blue-600 py-3 text-xs font-black tracking-widest text-white uppercase shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-300"
          }
        >
          {isCooldown ? "WAIT" : "RAID"}
        </button>
      </form>
    </div>
  );
}
