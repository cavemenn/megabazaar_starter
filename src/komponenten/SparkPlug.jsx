export default function SparkPlug({ energiestatus }) {
  const an = energiestatus === 'on';
  return (
    <div className="teil zuendkerze">
      <div className={an ? 'licht licht_an' : 'licht'}>{an ? 'Licht an' : 'Licht aus'}</div>
    </div>
  );
}
