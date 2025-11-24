

interface TimeSheetFormProps {
    description: string;
    setDescription: (desc: string) => void;
    rate: number;
    setRate: (rate: number) => void;
}

export default function TimeSheetForm({ description, setDescription, rate, setRate }: TimeSheetFormProps){
    return (
      <form>
        <div>
          <p>Please enter a description and rate for the new time sheet.</p>
        </div>
        <div className='mb-3'>
          <label className='form-label'>Description</label>
          <textarea
            className='form-control'
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className='mb-3'>
          <label className='form-label'>Rate</label>
          <input
            type='number'
            className='form-control'
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            onFocus={(e) => {
              if (e.target.value === '0') {
                e.target.value = '';
              }
            }}
            onBlur={(e) => {
              if (e.target.value === '') {
                e.target.value = '0';
              }
            }}
          />
        </div>
      </form>
    );
}