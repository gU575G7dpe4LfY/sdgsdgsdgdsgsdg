import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Shield, Clock, CheckCircle, Zap, Star, Lock } from 'lucide-react';
import { PayPalLogo } from './PayPalLogo';
import { USDTLogo, XRPLogo, LitecoinLogo, SolanaLogo, DogecoinLogo } from './CryptoLogos';

interface PaymentPageProps {
  onBack: () => void;
  orderData: {
    service: string;
    platform: string;
    quantity: number;
    price: number;
  };
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ onBack, orderData }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const paymentMethods = [
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <PayPalLogo className="w-6 h-6" />,
      description: 'Paiement sécurisé via PayPal',
      color: 'blue',
      popular: true
    },
    {
      id: 'usdt',
      name: 'USDT (TRC20)',
      icon: <USDTLogo className="w-6 h-6" />,
      description: 'Tether sur réseau TRON',
      color: 'green',
      popular: false
    },
    {
      id: 'xrp',
      name: 'XRP',
      icon: <XRPLogo className="w-6 h-6" />,
      description: 'Ripple Network',
      color: 'gray',
      popular: false
    },
    {
      id: 'ltc',
      name: 'Litecoin',
      icon: <LitecoinLogo className="w-6 h-6" />,
      description: 'Litecoin Network',
      color: 'blue',
      popular: false
    },
    {
      id: 'sol',
      name: 'Solana',
      icon: <SolanaLogo className="w-6 h-6" />,
      description: 'Solana Network',
      color: 'purple',
      popular: true
    },
    {
      id: 'doge',
      name: 'Dogecoin',
      icon: <DogecoinLogo className="w-6 h-6" />,
      description: 'Dogecoin Network',
      color: 'yellow',
      popular: false
    }
  ];

  const handlePayment = () => {
    if (!selectedPaymentMethod) return;
    
    setIsProcessing(true);
    
    // Simulation du processus de paiement
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Retour automatique après 3 secondes
      setTimeout(() => {
        onBack();
      }, 3000);
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        {/* Fond Matrix animé */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-green-400/30 font-mono text-sm animate-matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                textShadow: '0 0 10px #22C55E'
              }}
            >
              {['0', '1', 'X', '#', '█', '▓', 'SUCCESS', 'PAID'][Math.floor(Math.random() * 8)]}
            </div>
          ))}
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          {/* Icône de succès avec effet Matrix */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-green-400/20 rounded-full blur-3xl animate-pulse" />
            <CheckCircle className="w-24 h-24 text-green-400 mx-auto relative z-10 animate-float-gentle" 
                        style={{ 
                          filter: 'drop-shadow(0 0 30px rgba(34, 197, 94, 0.8))',
                          textShadow: '0 0 20px #22C55E'
                        }} />
          </div>
          
          {/* Titre avec effet Matrix */}
          <h1 className="text-4xl md:text-6xl font-bold font-mono text-green-400 mb-6 tracking-[0.1em] animate-matrix-text-flicker"
              style={{ 
                textShadow: '0 0 30px #22C55E, 0 0 60px #22C55E, 0 0 90px #22C55E',
                fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
              }}>
            PAIEMENT CONFIRMÉ
          </h1>
          
          {/* Sous-titre */}
          <p className="text-green-400/80 font-mono text-xl mb-8 tracking-[0.1em]">
            Votre commande est en cours de traitement...
          </p>
          
          {/* Carte de résumé avec design Matrix */}
          <div className="bg-black/80 backdrop-blur-sm border border-green-400/50 rounded-lg p-8 
                          shadow-[0_0_50px_rgba(34,197,94,0.3)] hover:shadow-[0_0_80px_rgba(34,197,94,0.4)]
                          transition-all duration-500 animate-float-gentle-delayed">
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold">Service:</span>
                <span className="text-white font-mono font-bold">{orderData.service}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold">Plateforme:</span>
                <span className="text-white font-mono font-bold">{orderData.platform}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-green-400/30">
                <span className="text-green-400/80 font-mono font-bold">Quantité:</span>
                <span className="text-white font-mono font-bold">{orderData.quantity.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-4 bg-green-400/10 rounded-lg px-4 mt-4">
                <span className="text-green-400 font-mono font-bold text-xl">TOTAL PAYÉ:</span>
                <span className="text-green-400 font-mono font-bold text-2xl"
                      style={{ textShadow: '0 0 15px #22C55E' }}>
                  {orderData.price.toFixed(2)}€
                </span>
              </div>
            </div>
          </div>
          
          {/* Message de redirection */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <p className="text-green-400/60 font-mono text-lg tracking-[0.2em]">
              REDIRECTION AUTOMATIQUE...
            </p>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Fond Matrix animé */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/20 font-mono text-sm animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
              textShadow: '0 0 8px #00FFFF'
            }}
          >
            {['0', '1', 'X', '#', 'PAY', 'BUY', '█', '▓'][Math.floor(Math.random() * 8)]}
          </div>
        ))}
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-black/90" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header avec bouton retour */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={onBack}
            className="group flex items-center gap-3 text-cyan-400 hover:text-white 
                     transition-all duration-300 font-mono font-bold
                     bg-black/60 backdrop-blur-sm border border-cyan-400/40 
                     rounded-lg px-6 py-3 hover:border-cyan-400/80 hover:scale-105
                     shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
            style={{ textShadow: '0 0 10px #00FFFF' }}
          >
            <ArrowLeft className="w-5 h-5 group-hover:transform group-hover:-translate-x-1 transition-transform duration-300" />
            RETOUR
          </button>

          {/* Indicateur de sécurité */}
          <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-green-400/40 
                          rounded-lg px-4 py-2 text-green-400">
            <Lock className="w-4 h-4" />
            <span className="font-mono text-sm font-bold">PAIEMENT SÉCURISÉ</span>
          </div>
        </div>

        {/* Titre principal avec effet Matrix */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold font-mono text-cyan-400 mb-6 tracking-[0.15em] animate-matrix-text-flicker"
              style={{ 
                textShadow: '0 0 30px #00FFFF, 0 0 60px #00FFFF, 0 0 90px #00FFFF',
                fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
              }}>
            PAIEMENT
          </h1>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            <Zap className="w-6 h-6 text-cyan-400" style={{ filter: 'drop-shadow(0 0 10px #00FFFF)' }} />
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          </div>
          <p className="text-cyan-400/60 font-mono text-lg tracking-[0.2em]">
            FINALISATION DE VOTRE COMMANDE
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Résumé de la commande */}
            <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/40 rounded-lg p-8
                            shadow-[0_0_50px_rgba(0,255,255,0.3)] hover:shadow-[0_0_80px_rgba(0,255,255,0.4)]
                            transition-all duration-500 animate-float-gentle">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-cyan-400/20 rounded-lg">
                  <CreditCard className="w-6 h-6 text-cyan-400" />
                </div>
                <h2 className="text-2xl font-bold font-mono text-cyan-400 tracking-[0.1em]"
                    style={{ 
                      textShadow: '0 0 15px #00FFFF',
                      fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                    }}>
                  RÉSUMÉ COMMANDE
                </h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-black/40 rounded-lg p-6 border border-cyan-400/20">
                  <div className="flex justify-between items-center py-3 border-b border-cyan-400/20">
                    <span className="text-cyan-400/80 font-mono font-bold">Service:</span>
                    <span className="text-white font-mono font-bold">{orderData.service}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-cyan-400/20">
                    <span className="text-cyan-400/80 font-mono font-bold">Plateforme:</span>
                    <span className="text-white font-mono font-bold">{orderData.platform}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-cyan-400/20">
                    <span className="text-cyan-400/80 font-mono font-bold">Quantité:</span>
                    <span className="text-white font-mono font-bold">{orderData.quantity.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-4 bg-cyan-400/10 rounded-lg px-4 mt-4">
                    <span className="text-cyan-400 font-mono font-bold text-xl">TOTAL:</span>
                    <span className="text-cyan-400 font-mono font-bold text-2xl"
                          style={{ textShadow: '0 0 15px #00FFFF' }}>
                      {orderData.price.toFixed(2)}€
                    </span>
                  </div>
                </div>

                {/* Garanties avec design amélioré */}
                <div className="space-y-4">
                  <h3 className="text-cyan-400 font-mono font-bold text-lg mb-4 tracking-[0.1em]">
                    GARANTIES INCLUSES
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 bg-black/40 rounded-lg p-4 border border-cyan-400/20">
                      <div className="p-2 bg-green-400/20 rounded-lg">
                        <Shield className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <span className="font-mono font-bold text-white">Paiement 100% sécurisé</span>
                        <p className="text-cyan-400/60 font-mono text-sm">Chiffrement SSL & protection anti-fraude</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-black/40 rounded-lg p-4 border border-cyan-400/20">
                      <div className="p-2 bg-blue-400/20 rounded-lg">
                        <Clock className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <span className="font-mono font-bold text-white">Livraison sous 24h</span>
                        <p className="text-cyan-400/60 font-mono text-sm">Traitement automatique et rapide</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-black/40 rounded-lg p-4 border border-cyan-400/20">
                      <div className="p-2 bg-yellow-400/20 rounded-lg">
                        <Star className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div>
                        <span className="font-mono font-bold text-white">Qualité premium garantie</span>
                        <p className="text-cyan-400/60 font-mono text-sm">Comptes réels et engagement authentique</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Méthodes de paiement */}
            <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/40 rounded-lg p-8
                            shadow-[0_0_50px_rgba(0,255,255,0.3)] hover:shadow-[0_0_80px_rgba(0,255,255,0.4)]
                            transition-all duration-500 animate-float-gentle-delayed">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-cyan-400/20 rounded-lg">
                  <CreditCard className="w-6 h-6 text-cyan-400" />
                </div>
                <h2 className="text-2xl font-bold font-mono text-cyan-400 tracking-[0.1em]"
                    style={{ 
                      textShadow: '0 0 15px #00FFFF',
                      fontFamily: "'Audiowide', 'Share Tech Mono', 'Orbitron', monospace"
                    }}>
                  MÉTHODE DE PAIEMENT
                </h2>
              </div>
              
              <div className="space-y-4 mb-8">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPaymentMethod(method.id)}
                    className={`w-full p-6 rounded-lg border transition-all duration-300 text-left relative overflow-hidden group
                              ${selectedPaymentMethod === method.id
                                ? 'border-cyan-400/80 bg-cyan-400/10 shadow-[0_0_30px_rgba(0,255,255,0.3)]'
                                : 'border-cyan-400/30 bg-black/40 hover:border-cyan-400/60 hover:bg-cyan-400/5 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]'
                              }`}
                  >
                    {/* Badge populaire */}
                    {method.popular && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-400 
                                      text-black text-xs font-bold px-2 py-1 rounded-full">
                        POPULAIRE
                      </div>
                    )}
                    
                    {/* Effet de hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 
                                   opacity-0 group-hover:opacity-100 transition-all duration-300`} />
                    
                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`p-3 rounded-lg ${
                        method.color === 'blue' ? 'bg-blue-500/20 border border-blue-500/40' :
                        method.color === 'green' ? 'bg-green-500/20 border border-green-500/40' :
                        method.color === 'purple' ? 'bg-purple-500/20 border border-purple-500/40' :
                        method.color === 'yellow' ? 'bg-yellow-500/20 border border-yellow-500/40' :
                        'bg-gray-500/20 border border-gray-500/40'
                      }`}>
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-mono font-bold text-white text-lg">{method.name}</div>
                        <div className="font-mono text-sm text-cyan-400/60">{method.description}</div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                        selectedPaymentMethod === method.id
                          ? 'border-cyan-400 bg-cyan-400/20'
                          : 'border-cyan-400/40'
                      }`}>
                        {selectedPaymentMethod === method.id && (
                          <div className="w-3 h-3 rounded-full bg-cyan-400" 
                               style={{ boxShadow: '0 0 10px #00FFFF' }} />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Bouton de paiement */}
              <button
                onClick={handlePayment}
                disabled={!selectedPaymentMethod || isProcessing}
                className={`w-full py-6 px-8 rounded-lg font-mono font-bold text-xl tracking-[0.1em]
                          transition-all duration-300 transform relative overflow-hidden group
                          ${selectedPaymentMethod && !isProcessing
                            ? 'bg-gradient-to-r from-cyan-400/20 to-cyan-400/30 border-2 border-cyan-400 text-cyan-400 hover:from-cyan-400/30 hover:to-cyan-400/40 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]'
                            : 'bg-gray-600/20 border-2 border-gray-600/40 text-gray-400 cursor-not-allowed'
                          }`}
                style={selectedPaymentMethod && !isProcessing ? { 
                  textShadow: '0 0 15px #00FFFF',
                  boxShadow: '0 0 30px rgba(0,255,255,0.3)'
                } : {}}
              >
                {/* Effet de brillance au hover */}
                {selectedPaymentMethod && !isProcessing && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                                 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                )}
                
                <div className="relative z-10">
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                      TRAITEMENT EN COURS...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-4">
                      <CreditCard className="w-7 h-7" />
                      CONFIRMER LE PAIEMENT
                    </div>
                  )}
                </div>
              </button>

              {!selectedPaymentMethod && (
                <p className="text-center text-cyan-400/60 font-mono text-sm mt-4">
                  Veuillez sélectionner une méthode de paiement
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};