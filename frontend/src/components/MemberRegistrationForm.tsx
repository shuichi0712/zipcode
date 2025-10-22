import React, { useState } from 'react';
import { memberApi, zipcodeApi } from '../services/api';
import { Member } from '../types';
import './MemberRegistrationForm.css';

const MemberRegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<Member>({
    name: '',
    age: 0,
    zipcode: '',
    address: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [fetchingAddress, setFetchingAddress] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) || 0 : value
    }));
  };

  const handleZipcodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const zipcode = e.target.value.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, zipcode }));

    // Auto-fetch address when zipcode is 7 digits
    if (zipcode.length === 7) {
      setFetchingAddress(true);
      try {
        const addressData = await zipcodeApi.getAddress(zipcode);
        setFormData(prev => ({ ...prev, address: addressData.address }));
        setMessage({ type: 'success', text: '住所を取得しました' });
        setTimeout(() => setMessage(null), 3000);
      } catch (error) {
        console.error('Error fetching address:', error);
        setMessage({ type: 'error', text: '住所の取得に失敗しました' });
        setTimeout(() => setMessage(null), 3000);
      } finally {
        setFetchingAddress(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Validation
      if (!formData.name || !formData.age || !formData.zipcode || !formData.address) {
        setMessage({ type: 'error', text: 'すべてのフィールドを入力してください' });
        setLoading(false);
        return;
      }

      if (formData.age < 0 || formData.age > 150) {
        setMessage({ type: 'error', text: '有効な年齢を入力してください' });
        setLoading(false);
        return;
      }

      if (formData.zipcode.length !== 7) {
        setMessage({ type: 'error', text: '郵便番号は7桁で入力してください' });
        setLoading(false);
        return;
      }

      await memberApi.create(formData);
      setMessage({ type: 'success', text: '会員登録が完了しました！' });

      // Reset form
      setFormData({
        name: '',
        age: 0,
        zipcode: '',
        address: ''
      });
    } catch (error) {
      console.error('Error creating member:', error);
      setMessage({ type: 'error', text: '会員登録に失敗しました' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>会員登録フォーム</h1>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">氏名 *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="山田 太郎"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">年齢 *</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age || ''}
            onChange={handleChange}
            placeholder="25"
            min="0"
            max="150"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="zipcode">郵便番号 * (7桁)</label>
          <input
            type="text"
            id="zipcode"
            name="zipcode"
            value={formData.zipcode}
            onChange={handleZipcodeChange}
            placeholder="1234567"
            maxLength={7}
            required
          />
          {fetchingAddress && <span className="loading-text">住所を取得中...</span>}
        </div>

        <div className="form-group">
          <label htmlFor="address">住所 *</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="郵便番号入力後、自動で入力されます"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="submit-button">
          {loading ? '登録中...' : '登録'}
        </button>
      </form>
    </div>
  );
};

export default MemberRegistrationForm;
